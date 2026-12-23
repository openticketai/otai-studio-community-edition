package Kernel::Language::en_StudioHumanReview;

use strict;
use warnings;
use utf8;

sub Data {
    my $Self = shift;
    my %Lang = (
        'Human Review'        => 'Human Review',
        'Human Review Needed' => 'Human Review Needed',
        'Human review details'=> 'Human review details',
        'Human review actions'=> 'Human review actions',
    );
    for my $Key ( keys %Lang ) {
        $Self->{Translation}->{$Key} = $Lang{$Key};
    }
    return 1;
}

1;
