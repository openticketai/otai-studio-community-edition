package Kernel::Language::en_StudioClassificationDisplay;

use strict;
use warnings;
use utf8;

sub Data {
    my $Self = shift;
    my %Lang = (
        'Ticket Information'            => 'Ticket Information',
        'Classification attributes'     => 'Classification attributes',
        'Queue confidence'              => 'Queue confidence',
        'Priority confidence'           => 'Priority confidence',
        'very uncertain'                => 'very uncertain',
        'uncertain'                     => 'uncertain',
        'certain'                       => 'certain',
        'very certain'                  => 'very certain',
    );
    for my $Key ( keys %Lang ) {
        $Self->{Translation}->{$Key} = $Lang{$Key};
    }
    return 1;
}

1;
