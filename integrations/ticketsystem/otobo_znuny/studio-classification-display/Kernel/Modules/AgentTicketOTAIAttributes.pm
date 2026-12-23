# --
# Read-only Ticket Zoom popup for classification DynamicFields.
# --
package Kernel::Modules::AgentTicketOTAIAttributes;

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

    if ( !$Self->{TicketID} ) {
        return $LayoutObject->ErrorScreen(
            Message => Translatable('Can\'t show classification attributes, no TicketID is given!'),
            Comment => Translatable('Please contact the administrator.'),
        );
    }

    my $TicketObject = $Kernel::OM->Get('Kernel::System::Ticket');
    if (
        !$TicketObject->TicketPermission(
            Type     => 'ro',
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

    my $Names  = $Kernel::OM->Get('Kernel::System::OTAIMetadata::Name');
    my $Prefix = $Names->Prefix();
    my $FieldList = $Kernel::OM->Get('Kernel::System::DynamicField')->DynamicFieldListGet(
        Valid      => 1,
        ObjectType => 'Ticket',
    ) || [];

    my @Rows;
    for my $FieldConfig (
        sort {
            ( $a->{FieldOrder} || 0 ) <=> ( $b->{FieldOrder} || 0 )
                || ( $a->{Name} || '' ) cmp ( $b->{Name} || '' )
        } @{$FieldList}
        )
    {
        next if !$FieldConfig || !$FieldConfig->{Name};
        next if index( $FieldConfig->{Name}, $Prefix ) != 0;
        my $Raw = $Ticket{ 'DynamicField_' . $FieldConfig->{Name} };
        push @Rows, {
            Name     => $FieldConfig->{Name},
            Label    => $FieldConfig->{Label} || $FieldConfig->{Name},
            Value    => ( defined $Raw && "$Raw" ne '' ) ? "$Raw" : '—',
            HasValue => ( defined $Raw && "$Raw" ne '' ) ? 1 : 0,
        };
    }

    if (@Rows) {
        $LayoutObject->Block( Name => 'HasFields' );
        for my $Row (@Rows) {
            $LayoutObject->Block( Name => 'Row', Data => $Row );
        }
    }
    else {
        $LayoutObject->Block( Name => 'NoFields', Data => { Prefix => $Prefix } );
    }

    my $Tn     = $TicketObject->TicketNumberLookup( TicketID => $Self->{TicketID} );
    my $Output = $LayoutObject->Header( Value => $Tn, Type => 'Small' );
    $Output .= $LayoutObject->Output(
        TemplateFile => 'AgentTicketOTAIAttributes',
        Data         => {
            TicketNumber => $Tn,
            TicketID     => $Self->{TicketID},
            Title        => $Ticket{Title} || '',
            Prefix       => $Prefix,
        },
    );
    $Output .= $LayoutObject->Footer( Type => 'Small' );
    return $Output;
}

1;
