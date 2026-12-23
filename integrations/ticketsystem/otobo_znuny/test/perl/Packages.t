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
like( $Review, qr/_UnmarkReviewed/, 'reset reopens the reviewed attribute' );
like( $Review, qr/_SaveDetails.+_UnmarkReviewed.+pop \@\{\$Actions\}.+_SaveActions/s, 'reset reopens the review line before dropping the action' );
like( $Review, qr/!\@Attributes && !\@\{\$Actions\}/, 'finished review stays open while a reset remains' );
like( $Review, qr/Return.*Zoom/s, 'zoom accept reads the Return parameter' );
like( $Review, qr/Action=AgentTicketZoom/, 'zoom accept returns to the ticket view' );
like( $Review, qr/previous_id/, 'review stores the previous destination id' );
like( $Review, qr/_ExistingDestinationID/, 'reset looks up whether the previous destination still exists' );
like( $Review, qr/QueueGet/, 'reset checks the queue catalog before treating a destination as gone' );
like( $Review, qr/PriorityGet/, 'reset checks the priority catalog before treating a destination as gone' );
like( $Review, qr/_ValidDestination/, 'reset treats a deactivated destination as gone' );
like( $Review, qr/return 0 if !exists \$List\{\$ID\}/, 'reset refuses a previous destination this agent cannot use' );
like( $Review, qr/\\u003c/, 'review card escapes JSON for a script tag' );

my $Dashboard = slurp("$Root/studio-human-review/Kernel/Output/HTML/Dashboard/OTAIHumanReview.pm");
like( $Dashboard, qr/FieldName\('HumanReviewDetails'\)/, 'dashboard search uses the configured field prefix' );
like( $Dashboard, qr/_Like=\*<\*;/, 'dashboard search matches a pending review marker anywhere in the field' );

my $Menu = slurp("$Root/studio-human-review/Kernel/Output/HTML/TicketMenu/OTAIHumanReview.pm");
like( $Menu, qr/HumanReviewActions/, 'ticket menu stays available while a review action can be reset' );

my $Mark = slurp("$Root/studio-human-review/Kernel/Modules/AgentTicketOTAIHumanReview.pm");
like( $Mark, qr/%s %s reviewed/, 'reviewed lines drop the comparison marker' );

my $Sidebar = slurp("$Root/studio-classification-display/Kernel/Output/HTML/OTAIClassification/Sidebar.pm");
like( $Sidebar, qr/key\s*=>\s*\$Attribute->\{key\}/, 'classification card sends the attribute key' );
like( $Sidebar, qr/_WidgetFields/, 'classification card keeps native ticket information fields' );
like( $Sidebar, qr/Customer ID/, 'classification card keeps the customer id' );
like( $Sidebar, qr/\\u003c/, 'classification card escapes JSON for a script tag' );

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
like( $Admin, qr/\\u003c/, 'admin tiles escape JSON for a script tag' );

my $Editor = slurp("$Root/studio-admin-configuration/Kernel/Modules/AdminOTAIPriorityAgent.pm");
like( $Editor, qr/PutSettings.+\$Client->Sync/s, 'sync and publish save the editor draft first' );
like( $Editor, qr/\\u003c/, 'agent editor escapes JSON for a script tag' );

my $Guard = slurp( File::Spec->catfile( $Bin, '..', '..', '..', '..', '..', '.githooks', 'public-guard.cjs' ) );
like( $Guard, qr/--remotes=\$\{destination\}/, 'new branch scan uses the destination remote' );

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
