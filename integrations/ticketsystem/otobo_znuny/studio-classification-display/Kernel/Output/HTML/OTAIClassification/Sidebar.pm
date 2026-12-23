# --
# Ticket Zoom classification card. Queue and priority only.
# --
package Kernel::Output::HTML::OTAIClassification::Sidebar;

use strict;
use warnings;

our @ObjectDependencies = (
    'Kernel::Config',
    'Kernel::Output::HTML::Layout',
    'Kernel::System::JSON',
    'Kernel::System::OTAIMetadata::Name',
    'Kernel::System::Ticket',
    'Kernel::System::Web::Request',
);

sub HTML {
    my ($Source) = @_;

    require Kernel::Output::HTML::OTAIClassification::Attributes;

    my $LayoutObject = $Kernel::OM->Get('Kernel::Output::HTML::Layout');
    my $UserID       = $LayoutObject->{UserID} || 0;
    return if !$UserID;

    my $RequestObject = $Kernel::OM->Get('Kernel::System::Web::Request');
    my $TicketID      = $RequestObject->GetParam( Param => 'TicketID' ) || '';
    return if $TicketID !~ /\A[0-9]+\z/;

    my $TicketObject = $Kernel::OM->Get('Kernel::System::Ticket');
    return if !$TicketObject->TicketPermission(
        Type     => 'ro',
        TicketID => $TicketID,
        UserID   => $UserID,
    );

    my %Ticket = $TicketObject->TicketGet(
        TicketID      => $TicketID,
        UserID        => $UserID,
        DynamicFields => 1,
        Silent        => 1,
    );
    return if !%Ticket;

    my $Names          = $Kernel::OM->Get('Kernel::System::OTAIMetadata::Name');
    my $DetailsField   = eval { $Names->FieldName('HumanReviewDetails') };
    my $Details        = $DetailsField ? ( $Ticket{ 'DynamicField_' . $DetailsField } || '' ) : '';
    my %NeedsReview    = map { $_ => 1 } _PendingAttributes($Details);
    my $LanguageObject = $LayoutObject->{LanguageObject};
    my $Base           = $LayoutObject->{Baselink} || 'index.pl?';
    my $Href           = $Base . 'Action=AgentTicketOTAIHumanReview;TicketID=' . $TicketID;
    my $CanReview      = _CanReview( $TicketObject, $TicketID, $UserID );

    my @Rows = (
        {
            label => $LanguageObject->Translate('State'),
            text  => $LanguageObject->Translate( $Ticket{State} || '' ),
        },
    );

    for my $Attribute ( Kernel::Output::HTML::OTAIClassification::Attributes::List() ) {
        my $Label  = $LanguageObject->Translate( $Attribute->{label} );
        my $Raw    = $Ticket{ 'DynamicField_' . $Names->FieldName( $Attribute->{field} ) };
        my $Native = $Ticket{ $Attribute->{label} } || '';
        next if !defined $Raw || $Raw eq '';
        my %Row = (
            key   => $Attribute->{key},
            label => $Label,
            text  => $LanguageObject->Translate($Native),
        );
        my $Confidence = $Raw + 0;
        my $Suggestion = $NeedsReview{ $Attribute->{key} } ? _Suggestion( $Details, $Attribute->{key} ) : undef;
        $Suggestion = undef if defined $Suggestion && _SameText( $Suggestion, $Native );
        if ( defined $Suggestion ) {
            my $Shown = $Suggestion;
            $Shown = $LanguageObject->Translate($Shown) if $Attribute->{key} eq 'priority';
            $Row{suggestion} = {
                value     => $Shown,
                percent   => int( $Confidence * 100 + 0.5 ) . '%',
                band      => _Band($Confidence),
                href      => $Href,
                canReview => $CanReview ? 1 : 0,
                canAccept => (
                    $CanReview && _ValueAllowed(
                        Name     => $Attribute->{key},
                        Label    => $Suggestion,
                        Ticket   => \%Ticket,
                        TicketID => $TicketID,
                        UserID   => $UserID,
                    )
                ) ? 1 : 0,
            };
        }
        else {
            $Row{badge} = $LanguageObject->Translate( _Band($Confidence) );
        }
        push @Rows, \%Row;
    }

    push @Rows, { label => $LanguageObject->Translate('Owner'), text => $Ticket{Owner} || '' }
        if ( $Ticket{Owner} || '' ) =~ /\S/;

    my $JSON = $Kernel::OM->Get('Kernel::System::JSON')->Encode(
        Data => [
            map {
                my %Row = %{$_};
                if ( $Row{suggestion} ) {
                    $Row{suggestion}{canReview} = $Row{suggestion}{canReview} ? \1 : \0;
                    $Row{suggestion}{canAccept} = $Row{suggestion}{canAccept} ? \1 : \0;
                }
                \%Row;
            } @Rows
        ],
    );
    return if !defined $JSON;

    my $Heading = $LayoutObject->{LanguageObject}->Translate('Ticket Information');
    my $Token   = $LayoutObject->{UserChallengeToken} || '';
    my $Inner   = qq{<script type="application/json" id="OTAIClassificationCardData" data-heading="$Heading">$JSON</script>}
        . q{<otai-ts-classification-card></otai-ts-classification-card>}
        . qq{<form id="OTAIClassificationAccept" method="post" action="$Base">}
        . qq{<input type="hidden" name="Action" value="AgentTicketOTAIHumanReview">}
        . qq{<input type="hidden" name="Subaction" value="Apply">}
        . qq{<input type="hidden" name="TicketID" value="$TicketID">}
        . qq{<input type="hidden" name="Attribute" value="">}
        . qq{<input type="hidden" name="Decision" value="accept">}
        . qq{<input type="hidden" name="Return" value="Zoom">}
        . qq{<input type="hidden" name="ChallengeToken" value="$Token">}
        . q{</form>}
        . qq{<script src="} . ( $Kernel::OM->Get('Kernel::Config')->Get('Frontend::WebPath') || '/otobo-web/' )
        . q{js/Core.Agent.OTAIClassification.js"></script>};

    require Kernel::Output::HTML::OTAIShadow;
    return Kernel::Output::HTML::OTAIShadow::Host($Inner);
}

sub _PendingAttributes {
    my ($Details) = @_;
    my @Names;
    for my $Line ( split /\n/, $Details || '' ) {
        next if $Line !~ /^([^:]+):\s+\S.*\s+\d+(?:\.\d+)?\s+<\s+\d+(?:\.\d+)?\s*$/;
        push @Names, lc $1;
    }
    return @Names;
}

sub _CanReview {
    my ( $TicketObject, $TicketID, $UserID ) = @_;
    return 0 if !$TicketObject->TicketPermission(
        Type     => 'rw',
        TicketID => $TicketID,
        UserID   => $UserID,
    );
    my $Loaded = eval {
        $Kernel::OM->Get('Kernel::System::Main')->Require(
            'Kernel::Modules::AgentTicketOTAIHumanReview',
            Silent => 1,
        );
    };
    return $Loaded ? 1 : 0;
}

sub _ValueAllowed {
    my (%Param) = @_;
    return 0 if !_CanReview(
        $Kernel::OM->Get('Kernel::System::Ticket'),
        $Param{TicketID},
        $Param{UserID},
    );
    my $TicketObject = $Kernel::OM->Get('Kernel::System::Ticket');
    my %List;
    if ( $Param{Name} eq 'queue' ) {
        %List = $TicketObject->TicketMoveList(
            TicketID => $Param{TicketID},
            UserID   => $Param{UserID},
            Action   => 'AgentTicketOTAIHumanReview',
            Type     => 'move_into',
        );
        $List{ $Param{Ticket}{QueueID} } = $Param{Ticket}{Queue};
    }
    elsif ( $Param{Name} eq 'priority' ) {
        %List = $TicketObject->TicketPriorityList(
            TicketID => $Param{TicketID},
            UserID   => $Param{UserID},
            Action   => 'AgentTicketOTAIHumanReview',
        );
    }
    my $Want = lc( $Param{Label} || '' );
    return 0 if $Want eq '';
    for my $ID ( keys %List ) {
        return 1 if lc( $List{$ID} || '' ) eq $Want;
    }
    return 0;
}

sub _Suggestion {
    my ( $Details, $Key ) = @_;
    return if $Details eq '';
    for my $Line ( split /\n/, $Details ) {
        if ( $Line =~ /\A\Q$Key\E:\s+(.+)\s+[0-9]+(?:\.[0-9]+)?\s*<\s*[0-9.]+\z/ ) {
            return $1;
        }
    }
    return;
}

sub _Band {
    my ($Confidence) = @_;
    return 'very uncertain' if $Confidence < 0.40;
    return 'uncertain'      if $Confidence < 0.75;
    return 'certain'        if $Confidence < 0.90;
    return 'very certain';
}

sub _SameText {
    my ( $Left, $Right ) = @_;
    $Left  //= '';
    $Right //= '';
    $Left  =~ s/^\s+|\s+$//g;
    $Right =~ s/^\s+|\s+$//g;
    return $Left ne '' && lc($Left) eq lc($Right);
}

1;
