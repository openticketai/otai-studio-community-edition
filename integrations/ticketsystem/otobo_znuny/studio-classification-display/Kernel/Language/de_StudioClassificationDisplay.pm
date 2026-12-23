package Kernel::Language::de_StudioClassificationDisplay;

use strict;
use warnings;
use utf8;

sub Data {
    my $Self = shift;
    my %Lang = (
        'Ticket Information'            => 'Ticket-Informationen',
        'Classification attributes'     => 'Klassifikationsattribute',
        'Queue confidence'              => 'Queue-Konfidenz',
        'Priority confidence'           => 'Prioritäts-Konfidenz',
        'very uncertain'                => 'sehr unsicher',
        'uncertain'                     => 'unsicher',
        'certain'                       => 'sicher',
        'very certain'                  => 'sehr sicher',
    );
    for my $Key ( keys %Lang ) {
        $Self->{Translation}->{$Key} = $Lang{$Key};
    }
    return 1;
}

1;
