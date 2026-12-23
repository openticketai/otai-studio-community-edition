# --
# Shadow host for Lit ticket-system screens.
# --
package Kernel::Output::HTML::OTAIShadow;

use strict;
use warnings;

sub Host {
    my ($Inner) = @_;
    $Inner //= '';
    my $WebPath = $Kernel::OM->Get('Kernel::Config')->Get('Frontend::WebPath') || '/otobo-web/';
    return qq{<link rel="stylesheet" href="$WebPath"skins/Agent/default/css/otai-ce-tokens.css>}
        . qq{<script type="module" src="$WebPath"js/otai-lit-ticketsystem.js"></script>}
        . qq{<otai-ui>$Inner</otai-ui>};
}

sub Page {
    my (%Param) = @_;
    my $Title = _EscapeText( $Param{Title} || '' );
    my $Body  = Host( $Param{Body} || '' );
    return Document(
        Cookies => $Param{Cookies} || '',
        HTML    => "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n"
          . "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n"
          . "<title>$Title</title>\n"
          . "<style>html,body{margin:0;min-height:100%;background:#f8fafc}otai-ui{display:block;min-height:100vh;padding:1.5rem}</style>\n"
          . "</head>\n<body>$Body</body>\n</html>\n",
    );
}

sub Document {
    my (%Param) = @_;
    my $HTML = $Param{HTML} || '';

    if ( _PSGI() ) {
        $Kernel::OM->Get('Kernel::Output::HTML::Layout')->_AddHeadersToResponseObject();
        return $HTML;
    }

    my $Cookies = $Param{Cookies} || '';
    return $Cookies
      . "Content-Type: text/html; charset=utf-8\n"
      . "X-Frame-Options: SAMEORIGIN\n\n"
      . $HTML;
}

sub _PSGI {
    my $LayoutObject = eval { $Kernel::OM->Get('Kernel::Output::HTML::Layout') };
    return 0 if !$LayoutObject;
    return 0 if !$LayoutObject->can('_AddHeadersToResponseObject');

    my $MainObject = eval { $Kernel::OM->Get('Kernel::System::Main') };
    return 0 if !$MainObject;

    my $Loaded = eval {
        $MainObject->Require( 'Kernel::System::Web::Response', Silent => 1 );
    };
    return $Loaded ? 1 : 0;
}

sub _EscapeText {
    my ($Value) = @_;
    $Value //= '';
    $Value =~ s{&}{&amp;}g;
    $Value =~ s{<}{&lt;}g;
    $Value =~ s{>}{&gt;}g;
    $Value =~ s{"}{&quot;}g;
    return $Value;
}

1;
