# --
# Save the priority AI description on Admin Priority ChangeAction.
# Priority has no create/update event, so this runs before the native save.
# --
package Kernel::System::OTAIDescriptionSave;

use strict;
use warnings;

our @ObjectDependencies = (
    'Kernel::Output::HTML::Layout',
    'Kernel::System::OTAIDescription',
    'Kernel::System::Web::Request',
);

sub new {
    my ( $Type, %Param ) = @_;
    my $Self = {%Param};
    bless( $Self, $Type );
    return $Self;
}

sub PreRun {
    my ( $Self, %Param ) = @_;

    return if ( $Self->{Action} || '' ) ne 'AdminPriority';
    return if ( $Self->{Subaction} || '' ) ne 'ChangeAction';

    my $LayoutObject = $Kernel::OM->Get('Kernel::Output::HTML::Layout');
    $LayoutObject->ChallengeTokenCheck();

    my $Request     = $Kernel::OM->Get('Kernel::System::Web::Request');
    my $PriorityID  = $Request->GetParam( Param => 'PriorityID' ) || '';
    my $Description = $Request->GetParam( Param => 'OTAIDescription' );
    return if $PriorityID !~ /\A[0-9]+\z/;
    return if !defined $Description;

    $Kernel::OM->Get('Kernel::System::OTAIDescription')->Set(
        ObjectType  => 'priority',
        ObjectID    => $PriorityID,
        Description => $Description,
    );
    return;
}

1;
