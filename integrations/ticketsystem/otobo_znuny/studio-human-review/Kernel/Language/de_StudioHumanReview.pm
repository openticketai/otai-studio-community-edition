package Kernel::Language::de_StudioHumanReview;

use strict;
use warnings;
use utf8;

sub Data {
    my $Self = shift;
    my %Lang = (
        'Human Review'        => 'Menschliche Prüfung',
        'Human Review Needed' => 'Menschliche Prüfung nötig',
        'Human review details'=> 'Details der menschlichen Prüfung',
        'Human review actions'=> 'Aktionen der menschlichen Prüfung',
    );
    for my $Key ( keys %Lang ) {
        $Self->{Translation}->{$Key} = $Lang{$Key};
    }
    return 1;
}

1;
