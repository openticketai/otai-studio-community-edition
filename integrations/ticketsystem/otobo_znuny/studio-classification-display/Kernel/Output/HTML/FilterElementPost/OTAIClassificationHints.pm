# --
# Ticket Zoom classification card and readable history lines.
# --
package Kernel::Output::HTML::FilterElementPost::OTAIClassificationHints;

use strict;
use warnings;

our @ObjectDependencies = (
    'Kernel::Output::HTML::Layout',
);

sub new {
    my ( $Type, %Param ) = @_;

    my $Self = {%Param};
    bless $Self, $Type;

    return $Self;
}

sub Run {
    my ( $Self, %Param ) = @_;

    return 1 if ref $Param{Data} ne 'SCALAR';
    my $Template = $Param{TemplateFile} || '';
    return 1 if $Template ne 'AgentTicketZoom/TicketInformation' && $Template ne 'AgentTicketHistory';
    return 1 if ${ $Param{Data} } =~ m{<otai-ui>|OTAIHistoryField};

    if ( $Template eq 'AgentTicketHistory' ) {
        require Kernel::Output::HTML::OTAIClassification::History;
        ${ $Param{Data} } =~ s{(<tbody>)(.*?)(</tbody>)}{
            Kernel::Output::HTML::OTAIClassification::History::Align( $1, $2, $3 )
        }sge;
        return 1;
    }

    require Kernel::Output::HTML::OTAIClassification::Sidebar;
    my $Panel = Kernel::Output::HTML::OTAIClassification::Sidebar::HTML( ${ $Param{Data} } );
    return 1 if !defined $Panel;
    ${ $Param{Data} } = $Panel;
    return 1;
}

1;
