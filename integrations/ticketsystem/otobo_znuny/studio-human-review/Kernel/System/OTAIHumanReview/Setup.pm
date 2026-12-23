# --
# Provision the human-review DynamicFields.
# --
package Kernel::System::OTAIHumanReview::Setup;

use strict;
use warnings;

our @ObjectDependencies = (
    'Kernel::System::Cache',
    'Kernel::System::DynamicField',
    'Kernel::System::Log',
    'Kernel::System::OTAIMetadata::Name',
);

sub new {
    my ( $Type, %Param ) = @_;
    my $Self = {};
    bless( $Self, $Type );
    return $Self;
}

sub Install {
    my ( $Self, %Param ) = @_;

    my $LogObject = $Kernel::OM->Get('Kernel::System::Log');
    my $Failed    = 0;
    for my $Field ( @{ $Self->_FieldDefinitions() } ) {
        my $FieldID = $Self->_EnsureDynamicField( %{$Field} );
        if ( !$FieldID ) {
            $Failed++;
            $LogObject->Log(
                Priority => 'error',
                Message  => "OTAIMetadata: failed to provision DynamicField '$Field->{Name}'.",
            );
        }
    }
    $Kernel::OM->Get('Kernel::System::Cache')->CleanUp();
    require Kernel::Output::HTML::OTAIClassification::Registry;
    Kernel::Output::HTML::OTAIClassification::Registry->RegisterField( Key => 'queue' );
    Kernel::Output::HTML::OTAIClassification::Registry->RegisterField( Key => 'priority' );
    return $Failed ? 0 : 1;
}

sub _FieldDefinitions {
    my ( $Self, %Param ) = @_;
    my $Names = $Kernel::OM->Get('Kernel::System::OTAIMetadata::Name');
    return [
        {
            Name       => $Names->FieldName('HumanReviewDetails'),
            Label      => 'Human review details',
            FieldOrder => 101,
            FieldType  => 'TextArea',
            ObjectType => 'Ticket',
            Config     => { DefaultValue => '', Rows => 4, Cols => 80 },
        },
        {
            Name       => $Names->FieldName('HumanReviewActions'),
            Label      => 'Human review actions',
            FieldOrder => 103,
            FieldType  => 'TextArea',
            ObjectType => 'Ticket',
            Config     => { DefaultValue => '', Rows => 6, Cols => 80 },
        },
    ];
}

sub _EnsureDynamicField {
    my ( $Self, %Field ) = @_;
    my $DynamicFieldObject = $Kernel::OM->Get('Kernel::System::DynamicField');
    my $Existing           = $DynamicFieldObject->DynamicFieldGet( Name => $Field{Name} );
    return $Existing->{ID} if $Existing && $Existing->{ID};
    return $DynamicFieldObject->DynamicFieldAdd(
        Name       => $Field{Name},
        Label      => $Field{Label},
        FieldOrder => $Field{FieldOrder},
        FieldType  => $Field{FieldType},
        ObjectType => $Field{ObjectType},
        Config     => $Field{Config},
        ValidID    => 1,
        UserID     => 1,
    );
}

1;
