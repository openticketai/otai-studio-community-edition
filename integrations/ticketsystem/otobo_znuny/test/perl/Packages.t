# Standalone package checks. Not an OTOBO UnitTest.
use strict;
use warnings;
use utf8;

use FindBin qw($Bin);
use Test::More;
use File::Spec;

my $Root = File::Spec->catdir( $Bin, '..', '..' );

sub slurp {
    my ($Path) = @_;
    open my $FH, '<:encoding(UTF-8)', $Path or die $Path;
    local $/;
    my $Text = <$FH>;
    close $FH;
    return $Text;
}

my $Registry = slurp("$Root/studio-classification-display/Kernel/Output/HTML/OTAIClassification/Registry.pm");
like( $Registry, qr/QueueConfidence/, 'registry names QueueConfidence' );
like( $Registry, qr/PriorityConfidence/, 'registry names PriorityConfidence' );
unlike( $Registry, qr/TypeConfidence/, 'registry does not name TypeConfidence' );
unlike( $Registry, qr/ServiceConfidence/, 'registry does not name ServiceConfidence' );

my $Setup = slurp("$Root/studio-classification-display/Kernel/System/OTAIMetadata/Setup.pm");
unlike( $Setup, qr/TypeConfidence/, 'classification setup skips TypeConfidence' );
unlike( $Setup, qr/ServiceConfidence/, 'classification setup skips ServiceConfidence' );

my $Review = slurp("$Root/studio-human-review/Kernel/Modules/AgentTicketOTAIHumanReview.pm");
like( $Review, qr/TicketQueueSet/, 'review can set the queue' );
like( $Review, qr/move_into/, 'review checks destination permission' );
like( $Review, qr/canAccept/, 'review hides Accept when the destination is refused' );

my $Sidebar = slurp("$Root/studio-classification-display/Kernel/Output/HTML/OTAIClassification/Sidebar.pm");
like( $Sidebar, qr/key\s*=>\s*\$Attribute->\{key\}/, 'classification card sends the attribute key' );

my $DescriptionField = slurp("$Root/studio-admin-configuration/Kernel/Output/HTML/FilterElementPost/OTAIDescriptionField.pm");
like( $DescriptionField, qr/otai-ts-description-field name="OTAIDescription"/, 'description field posts as OTAIDescription' );
unlike( $DescriptionField, qr/input type="hidden" name="OTAIDescription"/, 'description field does not rely on a hidden input' );

my $Store = slurp("$Root/studio-admin-configuration/Kernel/System/OTAIDescription.pm");
like( $Store, qr/otai_description/, 'description store uses otai_description' );
like( $Store, qr/OverlayComment/, 'description store overlays catalog comments' );

my $QueueEvent = slurp("$Root/studio-admin-configuration/Kernel/System/Queue/Event/OTAIDescription.pm");
like( $QueueEvent, qr/QueueCreate/, 'queue create stores the AI description' );
like( $QueueEvent, qr/QueueUpdate/, 'queue update stores the AI description' );

my $PrioritySave = slurp("$Root/studio-admin-configuration/Kernel/System/OTAIDescriptionSave.pm");
like( $PrioritySave, qr/AdminPriority/, 'priority change stores the AI description' );
like( $PrioritySave, qr/ChangeAction/, 'priority save runs on ChangeAction' );

my $Client = slurp("$Root/studio-admin-configuration/Kernel/System/OTAIStudioCE/Client.pm");
like( $Client, qr/Studio backend URL is not set/, 'client fails loud without a Studio URL' );
like( $Client, qr/Studio API token is not set/, 'client fails loud without a Studio token' );
like( $Client, qr{/v1/drafts/}, 'client calls Studio drafts' );

my $Admin = slurp("$Root/studio-admin-configuration/Kernel/Modules/AdminOTAI.pm");
like( $Admin, qr/AdminOTAIQueueAgent/, 'AI section opens the Queue tile' );
like( $Admin, qr/AdminOTAIPriorityAgent/, 'AI section opens the Priority tile' );
unlike( $Admin, qr/all-agents/, 'AI section has no combined tile' );

for my $Name (
    'studio-classification-display',
    'studio-human-review',
    'studio-admin-configuration',
    )
{
    ok( -f "$Root/$Name/$Name-OTOBO.sopm", "$Name OTOBO manifest exists" );
    ok( -f "$Root/$Name/$Name-Znuny.sopm", "$Name Znuny manifest exists" );
    ok( -f "$Root/$Name/var/httpd/htdocs/js/otai-lit-ticketsystem.js", "$Name ships the Lit bundle" );
}

my $HumanSOPM = slurp("$Root/studio-human-review/studio-human-review-OTOBO.sopm");
like( $HumanSOPM, qr/studio-classification-display/, 'human review requires classification display' );

done_testing();
