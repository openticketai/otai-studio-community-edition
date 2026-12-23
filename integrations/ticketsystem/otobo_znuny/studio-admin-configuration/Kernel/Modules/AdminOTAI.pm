# --
# Admin AI section with Queue and Priority tiles.
# --
package Kernel::Modules::AdminOTAI;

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

    my $LayoutObject = $Kernel::OM->Get('Kernel::Output::HTML::Layout');
    my $JSONObject   = $Kernel::OM->Get('Kernel::System::JSON');
    my $WebPath      = $Kernel::OM->Get('Kernel::Config')->Get('Frontend::WebPath') || '/otobo-web/';
    my $Client       = $Kernel::OM->Get('Kernel::System::OTAIStudioCE::Client');
    my $Missing      = $Client->Missing() || '';

    my $Queue = $JSONObject->Encode(
        Data => {
            label  => 'Queue',
            status => $Missing || 'Queue agent',
            href   => 'index.pl?Action=AdminOTAIQueueAgent',
        },
    );
    my $Priority = $JSONObject->Encode(
        Data => {
            label  => 'Priority',
            status => $Missing || 'Priority agent',
            href   => 'index.pl?Action=AdminOTAIPriorityAgent',
        },
    );

    $Queue    =~ s/</\\u003c/g;
    $Priority =~ s/</\\u003c/g;

    my $Output = $LayoutObject->Header();
    $Output .= $LayoutObject->NavigationBar();
    $Output .= qq{<link rel="stylesheet" href="$WebPath"skins/Agent/default/css/otai-ce-tokens.css>};
    $Output .= qq{<script type="module" src="$WebPath"js/otai-lit-ticketsystem.js"></script>};
    $Output .= qq{<script src="$WebPath"js/Core.Agent.OTAIAdmin.js"></script>};
    $Output .= qq{<script type="application/json" id="OTAIQueueTile">$Queue</script>};
    $Output .= qq{<script type="application/json" id="OTAIPriorityTile">$Priority</script>};
    $Output .= q{<otai-ts-admin-tile data-tile="OTAIQueueTile"></otai-ts-admin-tile>};
    $Output .= q{<otai-ts-admin-tile data-tile="OTAIPriorityTile"></otai-ts-admin-tile>};
    $Output .= $LayoutObject->Footer();
    return $Output;
}

1;
