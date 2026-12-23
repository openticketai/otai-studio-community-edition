# --
# Show the Human Review ticket action while a review line or a resettable
# review action remains.
# --
package Kernel::Output::HTML::TicketMenu::OTAIHumanReview;

use strict;
use warnings;

use parent 'Kernel::Output::HTML::TicketMenu::Generic';

sub Run {
    my ( $Self, %Param ) = @_;

    return if !$Param{Ticket} || !$Param{Ticket}->{TicketID};

    my $Names = $Kernel::OM->Get('Kernel::System::OTAIMetadata::Name');
    my $DetailsField = 'DynamicField_' . $Names->FieldName('HumanReviewDetails');
    my $ActionsField = 'DynamicField_' . $Names->FieldName('HumanReviewActions');

    my $Details = $Param{Ticket}->{$DetailsField};
    my $Actions = $Param{Ticket}->{$ActionsField};
    if ( !defined $Details || !defined $Actions ) {
        my %Ticket = $Kernel::OM->Get('Kernel::System::Ticket')->TicketGet(
            TicketID      => $Param{Ticket}->{TicketID},
            UserID        => $Self->{UserID},
            DynamicFields => 1,
        );
        $Details = $Ticket{$DetailsField} if !defined $Details;
        $Actions = $Ticket{$ActionsField} if !defined $Actions;
    }

    my $Pending = defined $Details
        && $Details =~ /^[^:]+:\s+\S.*\s+\d+(?:\.\d+)?\s+<\s+\d+(?:\.\d+)?\s*$/m;
    my $HasActions = 0;
    if ( defined $Actions && $Actions ne '' ) {
        my $Decoded = eval { $Kernel::OM->Get('Kernel::System::JSON')->Decode( Data => $Actions ) };
        $HasActions = 1 if ref $Decoded eq 'ARRAY' && @{$Decoded};
    }
    return if !$Pending && !$HasActions;

    return $Self->SUPER::Run(%Param);
}

1;
