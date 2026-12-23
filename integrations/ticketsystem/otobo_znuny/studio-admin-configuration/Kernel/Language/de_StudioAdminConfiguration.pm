package Kernel::Language::de_StudioAdminConfiguration;

use strict;
use warnings;
use utf8;

sub Data {
    my $Self = shift;
    my %Lang = (
        'AI'                              => 'KI',
        'Queue agent'                     => 'Queue-Agent',
        'Priority agent'                  => 'Prioritäts-Agent',
        'AI classification description'   => 'KI-Klassifikationsbeschreibung',
        'Studio backend URL is not set.'  => 'Die Studio-Backend-URL ist nicht gesetzt.',
        'Studio API token is not set.'    => 'Das Studio-API-Token ist nicht gesetzt.',
    );
    for my $Key ( keys %Lang ) {
        $Self->{Translation}->{$Key} = $Lang{$Key};
    }
    return 1;
}

1;
