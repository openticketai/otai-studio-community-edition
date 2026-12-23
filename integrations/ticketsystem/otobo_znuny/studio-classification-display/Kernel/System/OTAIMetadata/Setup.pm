# --
# Provision the queue and priority confidence DynamicFields.
# --
package Kernel::System::OTAIMetadata::Setup;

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
    my $Ok        = 0;
    my $Failed    = 0;

    FIELD:
    for my $Field ( @{ $Self->_FieldDefinitions() } ) {
        my $FieldID = $Self->_EnsureDynamicField( %{$Field} );
        if ( !$FieldID ) {
            $Failed++;
            $LogObject->Log(
                Priority => 'error',
                Message  => "OTAIMetadata: failed to provision DynamicField '$Field->{Name}'.",
            );
            next FIELD;
        }
        $Ok++;
    }

    $Kernel::OM->Get('Kernel::System::Cache')->CleanUp();
    $LogObject->Log(
        Priority => 'notice',
        Message  => "OTAIMetadata setup ($Param{Event}): ok=$Ok failed=$Failed",
    );

    return $Failed ? 0 : 1;
}

sub _FieldDefinitions {
    my ( $Self, %Param ) = @_;

    return [
        $Self->_Text(
            Suffix     => 'QueueConfidence',
            Label      => 'Queue confidence',
            FieldOrder => 104,
        ),
        $Self->_Text(
            Suffix     => 'PriorityConfidence',
            Label      => 'Priority confidence',
            FieldOrder => 105,
        ),
    ];
}

sub _Text {
    my ( $Self, %Field ) = @_;

    $Field{Name}       = $Kernel::OM->Get('Kernel::System::OTAIMetadata::Name')->FieldName( delete $Field{Suffix} );
    $Field{ObjectType} = 'Ticket';
    $Field{FieldType}  = 'Text';
    $Field{Config}     = { DefaultValue => '' };
    return \%Field;
}

sub _EnsureDynamicField {
    my ( $Self, %Field ) = @_;

    my $DynamicFieldObject = $Kernel::OM->Get('Kernel::System::DynamicField');
    my $Existing           = $DynamicFieldObject->DynamicFieldGet( Name => $Field{Name} );
    if ( $Existing && $Existing->{ID} ) {
        return $Existing->{ID}
            if ( $Existing->{ObjectType} // '' ) eq $Field{ObjectType}
            && ( $Existing->{FieldType} // '' ) eq $Field{FieldType};
        my $Deleted = $DynamicFieldObject->DynamicFieldDelete(
            ID     => $Existing->{ID},
            UserID => 1,
        );
        return if !$Deleted;
    }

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
