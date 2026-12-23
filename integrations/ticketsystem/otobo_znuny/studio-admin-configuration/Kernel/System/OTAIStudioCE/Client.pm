# --
# HTTP client for studio-backend-ce /v1.
# --
package Kernel::System::OTAIStudioCE::Client;

use strict;
use warnings;

use HTTP::Tiny;

our @ObjectDependencies = (
    'Kernel::Config',
    'Kernel::System::JSON',
    'Kernel::System::Log',
);

sub new {
    my ( $Type, %Param ) = @_;
    my $Self = {};
    bless( $Self, $Type );
    return $Self;
}

sub Configured {
    my ( $Self, %Param ) = @_;
    my $Error = $Self->Missing();
    return $Error ? 0 : 1;
}

sub Missing {
    my ( $Self, %Param ) = @_;
    my $Config = $Kernel::OM->Get('Kernel::Config');
    my $URL    = $Config->Get('OTAIStudioCE::BackendURL');
    my $Token  = $Config->Get('OTAIStudioCE::APIToken');
    return 'Studio backend URL is not set.' if !defined $URL || $URL eq '';
    return 'Studio API token is not set.'   if !defined $Token || $Token eq '';
    return;
}

sub GetDraft {
    my ( $Self, %Param ) = @_;
    return $Self->_JSON( Method => 'GET', Path => '/v1/drafts/' . $Self->_Target(%Param) );
}

sub PutSettings {
    my ( $Self, %Param ) = @_;
    return $Self->_JSON(
        Method => 'PUT',
        Path   => '/v1/drafts/' . $Self->_Target(%Param) . '/settings',
        Body   => $Param{Settings},
    );
}

sub EditOption {
    my ( $Self, %Param ) = @_;
    return $Self->_JSON(
        Method => 'PUT',
        Path   => '/v1/drafts/' . $Self->_Target(%Param) . '/options/' . ( $Param{ExternalID} || '' ),
        Body   => {
            description => $Param{Description} // '',
            enabled     => $Param{Enabled} ? \1 : \0,
        },
    );
}

sub Sync {
    my ( $Self, %Param ) = @_;
    return $Self->_JSON( Method => 'POST', Path => '/v1/drafts/' . $Self->_Target(%Param) . '/sync' );
}

sub Preview {
    my ( $Self, %Param ) = @_;
    return $Self->_JSON( Method => 'GET', Path => '/v1/prompts/' . $Self->_Target(%Param) . '/preview' );
}

sub Publish {
    my ( $Self, %Param ) = @_;
    return $Self->_JSON( Method => 'POST', Path => '/v1/drafts/' . $Self->_Target(%Param) . '/publish' );
}

sub Destinations {
    my ( $Self, %Param ) = @_;
    return $Self->_JSON( Method => 'GET', Path => '/v1/destinations/' . $Self->_Target(%Param) );
}

sub Catalog {
    my ( $Self, %Param ) = @_;
    return $Self->_JSON( Method => 'GET', Path => '/v1/catalog/models' );
}

sub _Target {
    my ( $Self, %Param ) = @_;
    my $Target = $Param{Target} || '';
    die "Studio target must be queue or priority.\n" if $Target !~ /\A(?:queue|priority)\z/;
    return $Target;
}

sub _JSON {
    my ( $Self, %Param ) = @_;

    my $Missing = $Self->Missing();
    die "$Missing\n" if $Missing;

    my $Config = $Kernel::OM->Get('Kernel::Config');
    my $URL    = $Config->Get('OTAIStudioCE::BackendURL');
    my $Token  = $Config->Get('OTAIStudioCE::APIToken');
    $URL =~ s{/+\z}{};

    my $HTTP = HTTP::Tiny->new( timeout => 20 );
    my %Headers = (
        'Accept'        => 'application/json',
        'Authorization' => join( ' ', 'Bearer', $Token ),
    );
    my %Request = ( headers => \%Headers );
    if ( defined $Param{Body} ) {
        $Headers{'Content-Type'} = 'application/json';
        $Request{content} = $Kernel::OM->Get('Kernel::System::JSON')->Encode( Data => $Param{Body} );
    }
    my $Response = $HTTP->request( $Param{Method}, $URL . $Param{Path}, \%Request );
    if ( !$Response->{success} ) {
        my $Status = $Response->{status} || 0;
        die "Studio request failed with HTTP $Status.\n";
    }
    my $Decoded = $Kernel::OM->Get('Kernel::System::JSON')->Decode( Data => $Response->{content} || '{}' );
    return $Decoded;
}

1;
