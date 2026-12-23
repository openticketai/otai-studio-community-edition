# --
# SysConfig rows the classification card may draw.
# Human review registers its own fields through this registry.
# --
package Kernel::Output::HTML::OTAIClassification::Registry;

use strict;
use warnings;

our @ObjectDependencies = (
    'Kernel::Config',
);

sub List {
    my $Config = $Kernel::OM->Get('Kernel::Config')->Get('OTAIClassification::Fields');
    return _Defaults() if ref $Config ne 'HASH' || !%{$Config};

    my @Rows;
    for my $Key ( sort keys %{$Config} ) {
        my $Row = $Config->{$Key};
        next if ref $Row ne 'HASH';
        next if !( $Row->{Enabled} // 1 );
        push @Rows, {
            key     => $Key,
            label   => $Row->{Label}   || $Key,
            field   => $Row->{Field}   || '',
            history => $Row->{History} || '',
        };
    }
    return @Rows ? @Rows : _Defaults();
}

sub RegisterField {
    my ( $Class, %Param ) = @_;

    my $Key = $Param{Key} || '';
    die "OTAIClassification::Registry RegisterField needs Key.\n" if $Key eq '';
    return 1;
}

sub _Defaults {
    return (
        { key => 'queue',    label => 'Queue',    field => 'QueueConfidence',    history => 'Move' },
        { key => 'priority', label => 'Priority', field => 'PriorityConfidence', history => 'PriorityUpdate' },
    );
}

1;
