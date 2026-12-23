package Kernel::Language::en_StudioAdminConfiguration;

use strict;
use warnings;
use utf8;

sub Data {
    my $Self = shift;
    my %Lang = (
        'AI'                              => 'AI',
        'Queue agent'                     => 'Queue agent',
        'Priority agent'                  => 'Priority agent',
        'AI classification description'   => 'AI classification description',
        'Studio backend URL is not set.'  => 'Studio backend URL is not set.',
        'Studio API token is not set.'    => 'Studio API token is not set.',
    );
    for my $Key ( keys %Lang ) {
        $Self->{Translation}->{$Key} = $Lang{$Key};
    }
    return 1;
}

1;
