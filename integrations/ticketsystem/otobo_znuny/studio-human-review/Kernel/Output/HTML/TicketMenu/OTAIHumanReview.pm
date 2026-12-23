# --
# Show the Human Review ticket action while a review line remains.
# --
package Kernel::Output::HTML::TicketMenu::OTAIHumanReview;

use strict;
use warnings;

use parent 'Kernel::Output::HTML::TicketMenu::Generic';

sub Run {
    my ( $Self, %Param ) = @_;

    return if !$Param{Ticket} || !$Param{Ticket}->{TicketID};

    my $Field = 'DynamicField_'
        . $Kernel::OM->Get('Kernel::System::OTAIMetadata::Name')->FieldName('HumanReviewDetails');

    my $Details = $Param{Ticket}->{$Field};
    if ( !defined $Details ) {
        my %Ticket = $Kernel::OM->Get('Kernel::System::Ticket')->TicketGet(
            TicketID      => $Param{Ticket}->{TicketID},
            UserID        => $Self->{UserID},
            DynamicFields => 1,
        );
        $Details = $Ticket{$Field};
    }

    return if !defined $Details || $Details !~ /^[^:]+:\s+\S.*\s+\d+(?:\.\d+)?\s+<\s+\d+(?:\.\d+)?\s*$/m;

    return $Self->SUPER::Run(%Param);
}

1;
