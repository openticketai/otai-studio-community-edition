# --
# Extra AI description field on Admin Queue and Admin Priority.
# --
package Kernel::Output::HTML::FilterElementPost::OTAIDescriptionField;

use strict;
use warnings;

our @ObjectDependencies = (
    'Kernel::Output::HTML::Layout',
    'Kernel::System::OTAIDescription',
    'Kernel::System::Priority',
    'Kernel::System::Web::Request',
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
    return 1 if $Template ne 'AdminQueue' && $Template ne 'AdminPriority';

    my $Request    = $Kernel::OM->Get('Kernel::System::Web::Request');
    my $ObjectType = $Template eq 'AdminQueue' ? 'queue' : 'priority';
    my $Subaction  = $Request->GetParam( Param => 'Subaction' ) || '';

    if ( $ObjectType eq 'priority' && $Subaction eq 'AddAction' ) {
        my $Name = $Request->GetParam( Param => 'Name' ) || '';
        my $Description = $Request->GetParam( Param => 'OTAIDescription' );
        if ( $Name ne '' && defined $Description && ${ $Param{Data} } !~ m{name="Name"} ) {
            my $PriorityID = $Kernel::OM->Get('Kernel::System::Priority')->PriorityLookup(
                Priority => $Name,
            ) || '';
            if ( $PriorityID =~ /\A[0-9]+\z/ ) {
                $Kernel::OM->Get('Kernel::System::OTAIDescription')->Set(
                    ObjectType  => 'priority',
                    ObjectID    => $PriorityID,
                    Description => $Description,
                );
            }
        }
    }

    return 1 if $Subaction ne 'Add' && $Subaction ne 'Change'
        && $Subaction ne 'AddAction' && $Subaction ne 'ChangeAction';
    return 1 if ${ $Param{Data} } !~ m{name="Name"};

    my $ObjectID = $Request->GetParam( Param => $Template eq 'AdminQueue' ? 'QueueID' : 'PriorityID' ) || '';
    my $Value    = '';
    if ( $ObjectID =~ /\A[0-9]+\z/ ) {
        $Value = $Kernel::OM->Get('Kernel::System::OTAIDescription')->Get(
            ObjectType => $ObjectType,
            ObjectID   => $ObjectID,
        ) || '';
    }
    my $Safe = $Value;
    $Safe =~ s{&}{&amp;}g;
    $Safe =~ s{<}{&lt;}g;
    $Safe =~ s{>}{&gt;}g;
    $Safe =~ s{"}{&quot;}g;

    my $WebPath = $Kernel::OM->Get('Kernel::Config')->Get('Frontend::WebPath') || '/otobo-web/';
    my $Field   = qq{<div class="Field"><label>AI classification description</label>}
        . qq{<input type="hidden" name="OTAIDescription" value="$Safe">}
        . qq{<link rel="stylesheet" href="$WebPath"skins/Agent/default/css/otai-ce-tokens.css>}
        . qq{<script type="module" src="$WebPath"js/otai-lit-ticketsystem.js"></script>}
        . qq{<script src="$WebPath"js/Core.Agent.OTAIAdmin.js"></script>}
        . q{<otai-ts-description-field></otai-ts-description-field></div>};

    if ( ${ $Param{Data} } =~ m{</form>} ) {
        ${ $Param{Data} } =~ s{</form>}{$Field</form>};
    }
    return 1;
}

1;
