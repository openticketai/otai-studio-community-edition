# --
# DynamicField names. Physical name is Prefix plus Suffix.
# --
package Kernel::System::OTAIMetadata::Name;

use strict;
use warnings;

our @ObjectDependencies = (
    'Kernel::Config',
);

sub new {
    my ( $Type, %Param ) = @_;

    my $Self = {};
    bless( $Self, $Type );

    return $Self;
}

sub Prefix {
    my ( $Self, %Param ) = @_;

    my $Prefix = $Kernel::OM->Get('Kernel::Config')->Get('OTAIMetadata::DynamicFieldPrefix');
    if ( !defined $Prefix || $Prefix eq '' ) {
        die "OTAIMetadata::DynamicFieldPrefix is not set.\n";
    }
    return $Prefix;
}

sub FieldName {
    my ( $Self, $Suffix ) = @_;

    return $Self->Prefix() . $Suffix;
}

1;
