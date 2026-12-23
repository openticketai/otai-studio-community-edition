# --
# Human review for queue and priority.
# --
package Kernel::Modules::AgentTicketOTAIHumanReview;

use strict;
use warnings;

use Kernel::Language qw(Translatable);

our $ObjectManagerDisabled = 1;

sub new {
    my ( $Type, %Param ) = @_;
    my $Self = {%Param};
    bless( $Self, $Type );
    return $Self;
}

sub Run {
    my ( $Self, %Param ) = @_;

    my $LayoutObject = $Kernel::OM->Get('Kernel::Output::HTML::Layout');
    my $ParamObject  = $Kernel::OM->Get('Kernel::System::Web::Request');
    my $TicketObject = $Kernel::OM->Get('Kernel::System::Ticket');

    if ( !$Self->{TicketID} ) {
        return $LayoutObject->ErrorScreen(
            Message => Translatable('Can\'t review ticket, no TicketID is given!'),
        );
    }
    if (
        !$TicketObject->TicketPermission(
            Type     => 'rw',
            TicketID => $Self->{TicketID},
            UserID   => $Self->{UserID},
        )
        )
    {
        return $LayoutObject->NoPermission( WithHeader => 'yes' );
    }

    my %Ticket = $TicketObject->TicketGet(
        TicketID      => $Self->{TicketID},
        UserID        => $Self->{UserID},
        DynamicFields => 1,
    );
    my $Names = $Kernel::OM->Get('Kernel::System::OTAIMetadata::Name');
    my %ReviewField = (
        Details => $Names->FieldName('HumanReviewDetails'),
        Actions => $Names->FieldName('HumanReviewActions'),
    );
    my $ReviewDetails = $Ticket{ 'DynamicField_' . $ReviewField{Details} } || '';
    my @Attributes    = grep { /^(?:queue|priority)$/ } _PendingAttributes($ReviewDetails);
    my %Facts         = _DetailFacts($ReviewDetails);

    if ( ( $Self->{Subaction} || '' ) eq 'Apply' ) {
        $LayoutObject->ChallengeTokenCheck();
        my $Attribute = lc( $ParamObject->GetParam( Param => 'Attribute' ) || '' );
        my $Decision  = $ParamObject->GetParam( Param => 'Decision' ) || '';
        my $Applied   = _ApplyDecision(
            TicketID    => $Self->{TicketID},
            UserID      => $Self->{UserID},
            Action      => $Self->{Action},
            Ticket      => \%Ticket,
            ReviewField => \%ReviewField,
            Facts       => \%Facts,
            Needed      => \@Attributes,
            Attribute   => $Attribute,
            Decision    => $Decision,
            ValueID     => $ParamObject->GetParam( Param => 'ValueID' ) || '',
        );
        if ($Applied) {
            my $Return = $ParamObject->GetParam( Param => 'Return' ) || '';
            if ( $Return eq 'Zoom' ) {
                return $LayoutObject->Redirect(
                    OP => "Action=AgentTicketZoom;TicketID=$Self->{TicketID}",
                );
            }
            return $LayoutObject->Redirect(
                OP => "Action=$Self->{Action};TicketID=$Self->{TicketID}",
            );
        }
        return $LayoutObject->ErrorScreen(
            Message => Translatable('Could not save this attribute.'),
        );
    }

    if ( ( $Self->{Subaction} || '' ) eq 'Reset' ) {
        $LayoutObject->ChallengeTokenCheck();
        return $LayoutObject->ErrorScreen(
            Message => Translatable('Could not reset the review.'),
        ) if !_ResetDecisions(
            TicketID    => $Self->{TicketID},
            UserID      => $Self->{UserID},
            Action      => $Self->{Action},
            Ticket      => \%Ticket,
            ReviewField => \%ReviewField,
            Facts       => \%Facts,
            Needed      => \@Attributes,
        );
        return $LayoutObject->Redirect(
            OP => "Action=$Self->{Action};TicketID=$Self->{TicketID}",
        );
    }

    my $Actions = _LoadActions( Ticket => \%Ticket, ActionsField => $ReviewField{Actions} );
    if ( !@Attributes && !@{$Actions} ) {
        return $LayoutObject->ErrorScreen(
            Message => Translatable('This ticket no longer needs human review.'),
        );
    }

    return $Self->_Render(
        Ticket     => \%Ticket,
        Needed     => \@Attributes,
        Facts      => \%Facts,
        Layout     => $LayoutObject,
    );
}

sub _Render {
    my ( $Self, %Param ) = @_;

    my $LayoutObject = $Param{Layout};
    my $JSONObject   = $Kernel::OM->Get('Kernel::System::JSON');
    my $Base         = $LayoutObject->{Baselink} || 'index.pl?';
    my $Token        = $LayoutObject->{UserChallengeToken} || '';
    my $WebPath      = $Kernel::OM->Get('Kernel::Config')->Get('Frontend::WebPath') || '/otobo-web/';
    my $Body         = '';

    for my $Name ( @{ $Param{Needed} } ) {
        my $Fact    = $Param{Facts}{$Name} || {};
        my $Current = _CurrentLabel( Name => $Name, Ticket => $Param{Ticket} );
        my %Lists   = _OptionList(
            Name     => $Name,
            Ticket   => $Param{Ticket},
            TicketID => $Self->{TicketID},
            UserID   => $Self->{UserID},
            Action   => $Self->{Action},
        );
        my $Predicted = $Fact->{label} || '';
        my $CanAccept = 0;
        if ( $Predicted ne '' ) {
            $CanAccept = _IdForLabel( List => \%Lists, Label => $Predicted ) ? 1 : 0;
        }
        my @Options = map { { id => "$_", label => $Lists{$_} } } sort { lc( $Lists{$a} ) cmp lc( $Lists{$b} ) } keys %Lists;
        my $Payload = $JSONObject->Encode(
            Data => {
                label      => _AttributeLabel( $LayoutObject, $Name ),
                current    => $Current,
                predicted  => $Predicted,
                percent    => sprintf( '%.0f%%', ( $Fact->{confidence} || 0 ) * 100 ),
                canAccept  => $CanAccept ? \1 : \0,
                selectedId => _IdForLabel( List => \%Lists, Label => $Current ) || '',
                options    => \@Options,
            },
        );
        $Payload = _ScriptJSON($Payload);
        $Body .= qq{<script type="application/json" id="OTAIReviewCardData-$Name">$Payload</script>}
            . qq{<otai-ts-review-card attribute="$Name"></otai-ts-review-card>}
            . qq{<form id="OTAIReviewForm-$Name" method="post" action="$Base">}
            . qq{<input type="hidden" name="Action" value="$Self->{Action}">}
            . qq{<input type="hidden" name="Subaction" value="Apply">}
            . qq{<input type="hidden" name="TicketID" value="$Self->{TicketID}">}
            . qq{<input type="hidden" name="Attribute" value="$Name">}
            . qq{<input type="hidden" name="Decision" value="">}
            . qq{<input type="hidden" name="ValueID" value="">}
            . qq{<input type="hidden" name="ChallengeToken" value="$Token">}
            . q{</form>};
    }

    $Body .= qq{<form method="post" action="$Base">}
        . qq{<input type="hidden" name="Action" value="$Self->{Action}">}
        . qq{<input type="hidden" name="Subaction" value="Reset">}
        . qq{<input type="hidden" name="TicketID" value="$Self->{TicketID}">}
        . qq{<input type="hidden" name="ChallengeToken" value="$Token">}
        . q{<button type="submit">Reset</button></form>}
        . qq{<script src="$WebPath"js/Core.Agent.OTAIHumanReview.js"></script>};

    my $Cookies = '';
    if ( $LayoutObject->{SetCookies} ) {
        for my $Key ( sort keys %{ $LayoutObject->{SetCookies} } ) {
            $Cookies .= 'Set-Cookie: ' . $LayoutObject->{SetCookies}{$Key} . "\n";
        }
    }
    require Kernel::Output::HTML::OTAIShadow;
    return Kernel::Output::HTML::OTAIShadow::Page(
        Title   => $Param{Ticket}{TicketNumber} || '',
        Cookies => $Cookies,
        Body    => $Body,
    );
}

sub _ApplyDecision {
    my (%Param) = @_;
    my $Attribute = $Param{Attribute} || '';
    my $Decision  = $Param{Decision}  || '';
    return 0 if $Decision !~ /^(?:accept|keep|choose)\z/;
    return 0 if !grep { $_ eq $Attribute } @{ $Param{Needed} };

    my $Fact       = $Param{Facts}{$Attribute} || {};
    my $Current    = _CurrentLabel( Name => $Attribute, Ticket => $Param{Ticket} );
    my $PreviousID = _CurrentID( Name => $Attribute, Ticket => $Param{Ticket} );
    my %List       = _OptionList( %Param, Name => $Attribute );
    my $Human      = $Current;

    if ( $Decision eq 'accept' ) {
        $Human = $Fact->{label} || '';
        my $ID = _IdForLabel( List => \%List, Label => $Human );
        return 0 if !$ID;
        return 0 if !_SetStandardByID( %Param, Name => $Attribute, ID => $ID );
    }
    elsif ( $Decision eq 'choose' ) {
        my $ID = $Param{ValueID} || '';
        return 0 if $ID eq '' || !exists $List{$ID};
        $Human = $List{$ID} || '';
        return 0 if !_SetStandardByID( %Param, Name => $Attribute, ID => $ID );
    }

    return 0 if !_AppendAction(
        %Param,
        Name       => $Attribute,
        Human      => $Human,
        Fact       => $Fact,
        Previous   => $Current,
        PreviousID => $PreviousID,
    );
    return _DropNeeded(%Param);
}

sub _ResetDecisions {
    my (%Param) = @_;
    my $Actions = _LoadActions( Ticket => $Param{Ticket}, ActionsField => $Param{ReviewField}{Actions} );
    return 1 if !@{$Actions};
    my $Last = $Actions->[-1];
    my $Name = lc( $Last->{attribute_name} || '' );
    return 0 if $Name !~ /^(?:queue|priority)\z/;
    my $Previous = $Last->{previous_value} || '';
    my %List     = _OptionList( %Param, Name => $Name );
    my $ID       = _ExistingDestinationID(
        Name   => $Name,
        ID     => $Last->{previous_id} || '',
        Label  => $Previous,
        UserID => $Param{UserID},
    );
    if ( $ID ne '' ) {
        return 0 if !exists $List{$ID};
        return 0 if !_SetStandardByID( %Param, Name => $Name, ID => $ID );
    }
    my $Details = $Param{Ticket}{ 'DynamicField_' . $Param{ReviewField}{Details} } || '';
    return 0 if !_SaveDetails(
        TicketID    => $Param{TicketID},
        UserID      => $Param{UserID},
        ReviewField => $Param{ReviewField},
        Details     => _UnmarkReviewed( $Details, $Name ),
    );
    pop @{$Actions};
    return _SaveActions(
        TicketID     => $Param{TicketID},
        UserID       => $Param{UserID},
        ActionsField => $Param{ReviewField}{Actions},
        Actions      => $Actions,
    );
}

sub _DropNeeded {
    my (%Param) = @_;
    my $Current = $Param{Ticket}{ 'DynamicField_' . $Param{ReviewField}{Details} } || '';
    return _SaveDetails(
        TicketID    => $Param{TicketID},
        UserID      => $Param{UserID},
        ReviewField => $Param{ReviewField},
        Details     => _MarkReviewed( $Current, $Param{Attribute} ),
    );
}

sub _PendingAttributes {
    my ($Details) = @_;
    my @Names;
    for my $Line ( split /\n/, $Details || '' ) {
        next if $Line !~ /^([^:]+):\s+(.+?)\s+(\d+(?:\.\d+)?)\s+<\s+(\d+(?:\.\d+)?)\s*$/;
        push @Names, lc $1;
    }
    return @Names;
}

sub _DetailFacts {
    my ($Details) = @_;
    my %Facts;
    for my $Line ( split /\n/, $Details || '' ) {
        next if $Line !~ /^([^:]+):\s+(.+?)\s+(\d+(?:\.\d+)?)\s+(?:<\s+)?(\d+(?:\.\d+)?)\s*(?:reviewed)?\s*$/;
        $Facts{ lc $1 } = { label => $2, confidence => $3 + 0, threshold => $4 + 0 };
    }
    return %Facts;
}

sub _MarkReviewed {
    my ( $Details, $Name ) = @_;
    my @Kept;
    for my $Line ( split /\n/, $Details || '' ) {
        next if $Line !~ /\S/;
        if ( $Line =~ /^([^:]+):\s+(.+?)\s+(\d+(?:\.\d+)?)\s+<\s+(\d+(?:\.\d+)?)\s*$/ && lc($1) eq lc( $Name || '' ) ) {
            push @Kept, sprintf '%s: %s %s %s reviewed', $1, $2, $3, $4;
            next;
        }
        push @Kept, $Line;
    }
    return join "\n", @Kept;
}

sub _UnmarkReviewed {
    my ( $Details, $Name ) = @_;
    my @Kept;
    for my $Line ( split /\n/, $Details || '' ) {
        next if $Line !~ /\S/;
        if (
            $Line =~ /^([^:]+):\s+(.+?)\s+(\d+(?:\.\d+)?)\s+(?:<\s+)?(\d+(?:\.\d+)?)\s+reviewed\s*$/
            && lc($1) eq lc( $Name || '' )
            )
        {
            push @Kept, sprintf '%s: %s %s < %s', $1, $2, $3, $4;
            next;
        }
        push @Kept, $Line;
    }
    return join "\n", @Kept;
}

sub _AppendAction {
    my (%Param) = @_;
    my $Actions = _LoadActions( Ticket => $Param{Ticket}, ActionsField => $Param{ReviewField}{Actions} );
    push @{$Actions}, {
        attribute_name       => $Param{Name},
        previous_id          => $Param{PreviousID} // '',
        previous_value       => $Param{Previous} // '',
        ai_suggested_value   => $Param{Fact}{label} // '',
        ai_confidence        => $Param{Fact}{confidence} // 0,
        confidence_threshold => $Param{Fact}{threshold} // 0,
        human_selected_value => $Param{Human} // '',
    };
    return _SaveActions(
        TicketID     => $Param{TicketID},
        UserID       => $Param{UserID},
        ActionsField => $Param{ReviewField}{Actions},
        Actions      => $Actions,
    );
}

sub _LoadActions {
    my (%Param) = @_;
    my $Raw      = $Param{Ticket}{ 'DynamicField_' . $Param{ActionsField} } || '[]';
    my $Existing = eval { $Kernel::OM->Get('Kernel::System::JSON')->Decode( Data => $Raw ) };
    return [] if ref $Existing ne 'ARRAY';
    return $Existing;
}

sub _SaveActions {
    my (%Param) = @_;
    my $Field = $Kernel::OM->Get('Kernel::System::DynamicField')->DynamicFieldGet( Name => $Param{ActionsField} );
    return 0 if !$Field || !$Field->{ID};
    my $Encoded = $Kernel::OM->Get('Kernel::System::JSON')->Encode( Data => $Param{Actions} );
    return 0 if !defined $Encoded;
    return $Kernel::OM->Get('Kernel::System::DynamicField::Backend')->ValueSet(
        DynamicFieldConfig => $Field,
        ObjectID           => $Param{TicketID},
        Value              => $Encoded,
        UserID             => $Param{UserID},
    );
}

sub _SaveDetails {
    my (%Param) = @_;
    my $Field = $Kernel::OM->Get('Kernel::System::DynamicField')->DynamicFieldGet( Name => $Param{ReviewField}{Details} );
    return 0 if !$Field || !$Field->{ID};
    return $Kernel::OM->Get('Kernel::System::DynamicField::Backend')->ValueSet(
        DynamicFieldConfig => $Field,
        ObjectID           => $Param{TicketID},
        Value              => $Param{Details},
        UserID             => $Param{UserID},
    );
}

sub _SetStandardByID {
    my (%Param) = @_;
    my $TicketObject = $Kernel::OM->Get('Kernel::System::Ticket');
    if ( $Param{Name} eq 'queue' ) {
        return 1 if $Param{ID} eq ( $Param{Ticket}{QueueID} || '' );
        return $TicketObject->TicketQueueSet(
            QueueID  => $Param{ID},
            TicketID => $Param{TicketID},
            UserID   => $Param{UserID},
        );
    }
    if ( $Param{Name} eq 'priority' ) {
        return 1 if $Param{ID} eq ( $Param{Ticket}{PriorityID} || '' );
        return $TicketObject->TicketPrioritySet(
            PriorityID => $Param{ID},
            TicketID   => $Param{TicketID},
            UserID     => $Param{UserID},
        );
    }
    return 0;
}

sub _OptionList {
    my (%Param) = @_;
    my $TicketObject = $Kernel::OM->Get('Kernel::System::Ticket');
    if ( $Param{Name} eq 'queue' ) {
        my %Queues = $TicketObject->TicketMoveList(
            TicketID => $Param{TicketID},
            UserID   => $Param{UserID},
            Action   => $Param{Action},
            Type     => 'move_into',
        );
        $Queues{ $Param{Ticket}{QueueID} } = $Param{Ticket}{Queue};
        return %Queues;
    }
    if ( $Param{Name} eq 'priority' ) {
        return $TicketObject->TicketPriorityList(
            TicketID => $Param{TicketID},
            UserID   => $Param{UserID},
            Action   => $Param{Action},
        );
    }
    return ();
}

sub _ExistingDestinationID {
    my (%Param) = @_;
    my $ID    = $Param{ID}    || '';
    my $Label = $Param{Label} || '';
    if ( $Param{Name} eq 'queue' ) {
        my $QueueObject = $Kernel::OM->Get('Kernel::System::Queue');
        my %Queue;
        if ( $ID ne '' ) {
            %Queue = $QueueObject->QueueGet( ID => $ID );
        }
        if ( !$Queue{QueueID} && $Label ne '' ) {
            %Queue = $QueueObject->QueueGet( Name => $Label );
        }
        return '' if !$Queue{QueueID} || !_ValidDestination( ValidID => $Queue{ValidID} );
        return $Queue{QueueID};
    }
    if ( $Param{Name} eq 'priority' ) {
        my $PriorityObject = $Kernel::OM->Get('Kernel::System::Priority');
        my $PriorityID     = $ID;
        if ( $PriorityID eq '' && $Label ne '' ) {
            $PriorityID = _PriorityIDForLabel(
                PriorityObject => $PriorityObject,
                Label          => $Label,
            );
        }
        return '' if $PriorityID eq '';
        my %Priority = $PriorityObject->PriorityGet(
            PriorityID => $PriorityID,
            UserID     => $Param{UserID},
        );
        if ( !$Priority{ID} && $Label ne '' ) {
            $PriorityID = _PriorityIDForLabel(
                PriorityObject => $PriorityObject,
                Label          => $Label,
            );
            return '' if $PriorityID eq '';
            %Priority = $PriorityObject->PriorityGet(
                PriorityID => $PriorityID,
                UserID     => $Param{UserID},
            );
        }
        return '' if !$Priority{ID} || !_ValidDestination( ValidID => $Priority{ValidID} );
        return $Priority{ID};
    }
    return '';
}

sub _PriorityIDForLabel {
    my (%Param) = @_;
    my %All = $Param{PriorityObject}->PriorityList( Valid => 0 );
    for my $ID ( keys %All ) {
        return $ID if ( $All{$ID} || '' ) eq $Param{Label};
    }
    return '';
}

sub _ValidDestination {
    my (%Param) = @_;
    return 0 if !$Param{ValidID};
    my $Valid = $Kernel::OM->Get('Kernel::System::Valid')->ValidLookup(
        ValidID => $Param{ValidID},
    );
    return 1 if $Valid && $Valid eq 'valid';
    return 0;
}

sub _IdForLabel {
    my (%Param) = @_;
    my $Want = lc( $Param{Label} || '' );
    return if $Want eq '';
    for my $ID ( keys %{ $Param{List} } ) {
        return $ID if lc( $Param{List}{$ID} || '' ) eq $Want;
    }
    return;
}

sub _CurrentLabel {
    my (%Param) = @_;
    return $Param{Ticket}{Queue}    || '' if $Param{Name} eq 'queue';
    return $Param{Ticket}{Priority} || '' if $Param{Name} eq 'priority';
    return '';
}

sub _CurrentID {
    my (%Param) = @_;
    return $Param{Ticket}{QueueID}    || '' if $Param{Name} eq 'queue';
    return $Param{Ticket}{PriorityID} || '' if $Param{Name} eq 'priority';
    return '';
}

sub _AttributeLabel {
    my ( $LayoutObject, $Name ) = @_;
    return $LayoutObject->{LanguageObject}->Translate('Queue')    if $Name eq 'queue';
    return $LayoutObject->{LanguageObject}->Translate('Priority') if $Name eq 'priority';
    return $Name;
}

sub _ScriptJSON {
    my ($JSON) = @_;
    $JSON //= '';
    $JSON =~ s/</\\u003c/g;
    return $JSON;
}

1;
