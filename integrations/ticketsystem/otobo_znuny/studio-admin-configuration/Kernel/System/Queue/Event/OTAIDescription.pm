# --
# Save the AI classification description after a queue is created or updated.
# --
package Kernel::System::Queue::Event::OTAIDescription;

use strict;
use warnings;

our @ObjectDependencies = (
    'Kernel::System::OTAIDescription',
    'Kernel::System::Web::Request',
);

sub new {
    my ( $Type, %Param ) = @_;
    my $Self = {};
    bless( $Self, $Type );
    return $Self;
}

sub Run {
    my ( $Self, %Param ) = @_;

    return if ( $Param{Event} || '' ) ne 'QueueCreate' && ( $Param{Event} || '' ) ne 'QueueUpdate';
    my $Queue = $Param{Data}{Queue};
    return if ref $Queue ne 'HASH';
    my $QueueID = $Queue->{QueueID} || '';
    return if $QueueID !~ /\A[0-9]+\z/;

    my $Request = eval { $Kernel::OM->Get('Kernel::System::Web::Request') };
    return if !$Request;
    my $Description = $Request->GetParam( Param => 'OTAIDescription' );
    return if !defined $Description;

    $Kernel::OM->Get('Kernel::System::OTAIDescription')->Set(
        ObjectType  => 'queue',
        ObjectID    => $QueueID,
        Description => $Description,
    );
    return 1;
}

1;
