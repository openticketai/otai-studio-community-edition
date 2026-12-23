# --
# Admin editor for the priority classification agent.
# Also hosts the shared Queue/Priority editor flow.
# --
package Kernel::Modules::AdminOTAIPriorityAgent;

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
    return _RunAgent( $Self, Target => 'priority', Title => 'Priority' );
}

sub _RunAgent {
    my ( $Self, %Param ) = @_;

    my $LayoutObject = $Kernel::OM->Get('Kernel::Output::HTML::Layout');
    my $Client       = $Kernel::OM->Get('Kernel::System::OTAIStudioCE::Client');
    my $Missing      = $Client->Missing();
    my $JSONObject   = $Kernel::OM->Get('Kernel::System::JSON');
    my $ParamObject  = $Kernel::OM->Get('Kernel::System::Web::Request');

    if ( !$Missing && ( $Self->{Subaction} || '' ) =~ /\A(?:save|sync|publish)\z/ ) {
        $LayoutObject->ChallengeTokenCheck();
        my $Draft = eval { $JSONObject->Decode( Data => $ParamObject->GetParam( Param => 'DraftJSON' ) || '{}' ) };
        $Draft = {} if ref $Draft ne 'HASH';
        my $Ok = eval {
            if ( $Self->{Subaction} eq 'sync' ) {
                $Client->Sync( Target => $Param{Target} );
            }
            elsif ( $Self->{Subaction} eq 'publish' ) {
                $Client->Publish( Target => $Param{Target} );
            }
            else {
                $Client->PutSettings(
                    Target   => $Param{Target},
                    Settings => {
                        target            => $Param{Target},
                        active            => $Draft->{active} ? \1 : \0,
                        floor             => $Draft->{floor} // 0.75,
                        triggers          => $Draft->{triggers} || [],
                        extra_information => $Draft->{extra_information} // '',
                        provider          => $Draft->{provider} // '',
                        model_id          => $Draft->{model_id} // '',
                    },
                );
                for my $Option ( @{ $Draft->{options} || [] } ) {
                    next if ref $Option ne 'HASH';
                    $Client->EditOption(
                        Target      => $Param{Target},
                        ExternalID  => $Option->{external_id} || '',
                        Description => $Option->{description} // '',
                        Enabled     => $Option->{enabled} ? 1 : 0,
                    );
                }
            }
            1;
        };
        return $LayoutObject->ErrorScreen( Message => $@ || 'Studio request failed.' ) if !$Ok;
        return $LayoutObject->Redirect( OP => "Action=$Self->{Action}" );
    }

    my $Error   = $Missing || '';
    my $Draft   = {};
    my $Preview = '';
    if ( !$Missing ) {
        $Draft = eval { $Client->GetDraft( Target => $Param{Target} ) } || {};
        if ($@) {
            $Error = $@;
            $Error =~ s/\s+\z//;
        }
        else {
            my $Rendered = eval { $Client->Preview( Target => $Param{Target} ) } || {};
            $Preview = $Rendered->{text} || '' if ref $Rendered eq 'HASH';
        }
    }

    my $Settings = ref $Draft->{settings} eq 'HASH' ? $Draft->{settings} : {};
    my $Payload  = $JSONObject->Encode(
        Data => {
            target  => $Param{Title},
            error   => $Error,
            preview => $Preview,
            draft   => {
                active            => $Settings->{active} ? \1 : \0,
                floor             => $Settings->{floor} // 0.75,
                triggers          => $Settings->{triggers} || [],
                extra_information => $Settings->{extra_information} // '',
                provider          => $Settings->{provider} // '',
                model_id          => $Settings->{model_id} // '',
                options           => $Draft->{options} || [],
            },
        },
    );

    my $WebPath = $Kernel::OM->Get('Kernel::Config')->Get('Frontend::WebPath') || '/otobo-web/';
    my $Token   = $LayoutObject->{UserChallengeToken} || '';
    my $Output  = $LayoutObject->Header();
    $Output .= $LayoutObject->NavigationBar();
    $Output .= qq{<link rel="stylesheet" href="$WebPath"skins/Agent/default/css/otai-ce-tokens.css>};
    $Output .= qq{<script type="module" src="$WebPath"js/otai-lit-ticketsystem.js"></script>};
    $Output .= qq{<script src="$WebPath"js/Core.Agent.OTAIAdmin.js"></script>};
    $Output .= qq{<script type="application/json" id="OTAIAgentEditorData">$Payload</script>};
    $Output .= q{<otai-ts-agent-editor></otai-ts-agent-editor>};
    $Output .= qq{<form id="OTAIAgentEditorForm" method="post" action="index.pl">};
    $Output .= qq{<input type="hidden" name="Action" value="$Self->{Action}">};
    $Output .= q{<input type="hidden" name="Subaction" value="">};
    $Output .= q{<input type="hidden" name="DraftJSON" value="">};
    $Output .= qq{<input type="hidden" name="ChallengeToken" value="$Token">};
    $Output .= q{</form>};
    $Output .= $LayoutObject->Footer();
    return $Output;
}

1;
