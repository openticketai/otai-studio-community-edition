# --
# Store AI classification descriptions for queues and priorities.
# --
package Kernel::System::OTAIDescription;

use strict;
use warnings;

our @ObjectDependencies = (
    'Kernel::System::DB',
    'Kernel::System::Log',
);

sub new {
    my ( $Type, %Param ) = @_;
    my $Self = {};
    bless( $Self, $Type );
    return $Self;
}

sub Get {
    my ( $Self, %Param ) = @_;

    my $ObjectType = $Param{ObjectType} || '';
    my $ObjectID   = $Param{ObjectID}   || 0;
    return if $ObjectType !~ /\A(?:queue|priority)\z/;
    return if $ObjectID !~ /\A[0-9]+\z/;

    my $DBObject = $Kernel::OM->Get('Kernel::System::DB');
    return if !$DBObject->Prepare(
        SQL  => 'SELECT description FROM otai_description WHERE object_type = ? AND object_id = ?',
        Bind => [ \$ObjectType, \$ObjectID ],
    );
    while ( my @Row = $DBObject->FetchrowArray() ) {
        return $Row[0] if defined $Row[0] && $Row[0] =~ /\S/;
    }
    return;
}

sub Set {
    my ( $Self, %Param ) = @_;

    my $ObjectType  = $Param{ObjectType}  || '';
    my $ObjectID    = $Param{ObjectID}    || 0;
    my $Description = defined $Param{Description} ? $Param{Description} : '';
    return if $ObjectType !~ /\A(?:queue|priority)\z/;
    return if $ObjectID !~ /\A[0-9]+\z/;

    my $DBObject = $Kernel::OM->Get('Kernel::System::DB');
    $Self->Delete( ObjectType => $ObjectType, ObjectID => $ObjectID );
    return 1 if $Description !~ /\S/;
    return $DBObject->Do(
        SQL  => 'INSERT INTO otai_description (object_type, object_id, description) VALUES (?, ?, ?)',
        Bind => [ \$ObjectType, \$ObjectID, \$Description ],
    );
}

sub Delete {
    my ( $Self, %Param ) = @_;
    my $ObjectType = $Param{ObjectType} || '';
    my $ObjectID   = $Param{ObjectID}   || 0;
    return $Kernel::OM->Get('Kernel::System::DB')->Do(
        SQL  => 'DELETE FROM otai_description WHERE object_type = ? AND object_id = ?',
        Bind => [ \$ObjectType, \$ObjectID ],
    );
}

sub OverlayComment {
    my ( $Self, %Param ) = @_;
    my $Stored = $Self->Get(
        ObjectType => $Param{ObjectType},
        ObjectID   => $Param{ObjectID},
    );
    return $Stored if defined $Stored && $Stored =~ /\S/;
    return $Param{Comment} // '';
}

1;
