# --
# Dashboard widget for tickets whose review details still contain a review line.
# --
package Kernel::Output::HTML::Dashboard::OTAIHumanReview;

use strict;
use warnings;

use parent 'Kernel::Output::HTML::Dashboard::TicketGeneric';

sub new {
    my ( $Type, %Param ) = @_;

    my $Self = $Type->SUPER::new(%Param);
    my $Field = eval {
        $Kernel::OM->Get('Kernel::System::OTAIMetadata::Name')->FieldName('HumanReviewDetails');
    };
    if ($Field) {
        $Self->{Config} = { %{ $Self->{Config} } };
        $Self->{Config}{Attributes}
            = 'StateType=open;StateType=new;DynamicField_' . $Field . '_Like=*<*;';
    }
    return $Self;
}

1;
