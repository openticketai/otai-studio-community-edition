# --
# Admin editor for the queue classification agent.
# --
package Kernel::Modules::AdminOTAIQueueAgent;

use strict;
use warnings;

our $ObjectManagerDisabled = 1;

sub new {
    my ( $Type, %Param ) = @_;
    my $Self = {%Param};
    bless( $Self, $Type );
    return $Self;
}

sub Run {
    my ( $Self, %Param ) = @_;
    require Kernel::Modules::AdminOTAIPriorityAgent;
    return Kernel::Modules::AdminOTAIPriorityAgent::_RunAgent(
        $Self,
        Target => 'queue',
        Title  => 'Queue',
    );
}

1;
