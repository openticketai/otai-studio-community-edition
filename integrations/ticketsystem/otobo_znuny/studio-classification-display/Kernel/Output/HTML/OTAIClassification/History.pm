# --
# Readable classification lines on AgentTicketHistory.
# Called by FilterElementPost::OTAIClassificationHints.
# --
package Kernel::Output::HTML::OTAIClassification::History;

use strict;
use warnings;

our @ObjectDependencies = (
    'Kernel::Output::HTML::Layout',
);

my $ATTR_WIDTH  = 16;
my $VALUE_WIDTH = 32;

my %NATIVE_HISTORY;

sub _NativeHistory {
    return if %NATIVE_HISTORY;
    require Kernel::Output::HTML::OTAIClassification::Attributes;
    %NATIVE_HISTORY = map { $_->{history} => $_->{key} }
        Kernel::Output::HTML::OTAIClassification::Attributes::List();
    return;
}

sub Align {
    my ( $Open, $Body, $Close ) = @_;

    _NativeHistory();

    my @Parts = split /(?=<tr\b)/, $Body;
    my @Out;
    my $Index = 0;
    while ( $Index < @Parts ) {
        if ( _IsCollapsibleRow( $Parts[$Index] ) ) {
            my @Run;
            while ( $Index < @Parts && _IsCollapsibleRow( $Parts[$Index] ) ) {
                push @Run, $Parts[$Index];
                $Index++;
            }
            if ( grep { _IsMetadataRow($_) } @Run ) {
                push @Out, _CollapsedRows( \@Run );
            }
            else {
                push @Out, @Run;
            }
            next;
        }
        my $Part = $Parts[$Index];
        if ( $Part =~ /<tr\b/ && _IsOTAIFieldRow($Part) ) {
            push @Out, _AlignFieldRow($Part);
        }
        else {
            push @Out, $Part;
        }
        $Index++;
    }
    return $Open . join( '', @Out ) . $Close;
}

sub _IsCollapsibleRow {
    my ($Row) = @_;
    return $Row =~ /<tr\b/ && ( _IsMetadataRow($Row) || _NativeKey($Row) );
}

sub _IsMetadataRow {
    my ($Row) = @_;
    return $Row =~ /TicketDynamicFieldUpdate/ && _MetadataKind($Row);
}

sub _MetadataKind {
    my ($Row) = @_;
    return '' if $Row !~ /TicketDynamicFieldUpdate/;
    my $Text = _RowText($Row);
    return 'attributes' if $Text =~ /HumanReviewNeededAttributes/;
    return 'details'    if $Text =~ /HumanReviewDetails/;
    return 'actions'    if $Text =~ /HumanReviewActions/;
    return 'needed'     if $Text =~ /HumanReviewNeeded/;
    require Kernel::Output::HTML::OTAIClassification::Attributes;
    for my $Attribute ( Kernel::Output::HTML::OTAIClassification::Attributes::List() ) {
        return $Attribute->{key} if $Text =~ /\Q$Attribute->{field}\E/;
    }
    return '';
}

sub _NativeKey {
    my ($Row) = @_;
    my $Titles = join '|', map { quotemeta $_ } keys %NATIVE_HISTORY;
    return '' if $Titles eq '' || $Row !~ /title="($Titles)"/;
    return $NATIVE_HISTORY{$1} || '';
}

sub _CollapsedRows {
    my ($Rows) = @_;

    my @Lines = _OutcomeLines($Rows);
    if ( !@Lines ) {
        return grep { !_IsMetadataRow($_) } @{$Rows};
    }

    my $Template = $Rows->[0];
    my @Out;
    for my $Line (@Lines) {
        my $Row  = $Template;
        my $Cell = '<td class="OTAIHistoryField" style="font-family:ui-monospace,Consolas,monospace;white-space:pre" title="OTAIClassification">'
          . _HTMLEscape($Line) . '</td>';
        $Row =~ s{<td title="[^"]*">.*?</td>}{$Cell}s;
        push @Out, $Row;
    }
    return @Out;
}

sub _OutcomeLines {
    my ($Rows) = @_;

    my $LayoutObject   = $Kernel::OM->Get('Kernel::Output::HTML::Layout');
    my $LanguageObject = $LayoutObject->{LanguageObject};
    my ( %Native, %Confidence, %Below, %Unchanged );
    my $Attributes = '';
    my $Needed     = '';
    my $ByHuman    = 0;

    for my $Row ( @{$Rows} ) {
        my $Kind = _MetadataKind($Row);
        my $Text = _RowText($Row);
        if ( !$Kind ) {
            my $Key = _NativeKey($Row);
            next if !$Key;
            my $Value = _HistoryNewValue($Text);
            $Native{$Key} = $Value if defined $Value && $Value ne '';
            next;
        }
        my ( $From, $To ) = _HistoryFromTo($Text);
        if ( $Kind eq 'details' ) {
            if ( $To eq '' ) {
                %Below     = ();
                %Unchanged = ();
            }
            else {
                %Below     = ( %Below,     _BelowThreshold($To) );
                %Unchanged = ( %Unchanged, _Unchanged($To) );
            }
        }
        elsif ( $Kind eq 'attributes' ) {
            $Attributes = $To;
        }
        elsif ( $Kind eq 'needed' ) {
            $Needed = $To;
        }
        elsif ( $Kind eq 'actions' ) {
            $ByHuman = 1;
        }
        elsif ( $Kind =~ /\A(?:queue|priority|type|service)\z/ ) {
            $Confidence{$Kind} = $To;
        }
    }

    my %Review = map { $_ => 1 } grep { length } split /\s*,\s*/, $Attributes;
    my $ReviewOn = $Needed eq '1';

    my @Lines;
    for my $Attribute ( Kernel::Output::HTML::OTAIClassification::Attributes::List() ) {
        my $Key      = $Attribute->{key};
        my $Accepted = $ByHuman && !defined $Confidence{$Key} ? $Native{$Key} : undef;
        my $Line     = _AttributeLine(
            $LanguageObject,
            $LanguageObject->Translate( $Attribute->{label} ),
            $Native{$Key},
            $Confidence{$Key},
            $Below{$Key},
            $Accepted,
            $ReviewOn && $Review{$Key},
            $Unchanged{$Key},
        );
        push @Lines, $Line if defined $Line;
    }
    return @Lines;
}

sub _AttributeLine {
    my ( $LanguageObject, $Label, $Native, $Confidence, $Below, $Accepted, $Marked, $Unchanged ) = @_;

    my ( $Value, $StatusKey, $Number );
    if ( defined $Accepted ) {
        $Value     = $Accepted;
        $StatusKey = 'OTAI history accepted';
    }
    elsif ( defined $Unchanged && $Unchanged ne '' ) {
        $Value     = $Unchanged;
        $StatusKey = 'OTAI history unchanged';
    }
    elsif ($Below) {
        $Number = _ConfidenceNumber( $Below->{confidence} );
        if ( defined $Native && $Native ne '' ) {
            $Value     = $Native;
            $StatusKey = 'OTAI history set review';
        }
        else {
            $Value     = $Below->{label};
            $StatusKey = 'OTAI history low';
        }
    }
    elsif ( ( defined $Native && $Native ne '' ) || defined $Confidence ) {
        $Value     = defined $Native ? $Native : '';
        $StatusKey = $Marked ? 'OTAI history set review' : 'OTAI history set';
    }
    else {
        return;
    }
    $Number = _ConfidenceNumber($Confidence) if defined $Confidence && $Confidence ne '';
    my $Status = $LanguageObject->Translate($StatusKey);
    $Status .= ' (' . $Number . ')' if defined $Number && $StatusKey ne 'OTAI history accepted';
    return _Pad( $Label, $ATTR_WIDTH ) . '  ' . _Pad( $Value, $VALUE_WIDTH ) . '  ' . $Status;
}

sub _ConfidenceNumber {
    my ($Raw) = @_;
    return if !defined $Raw || $Raw !~ /\A[0-9]+(?:\.[0-9]+)?\z/;
    return sprintf '%.2f', $Raw;
}

sub _Unchanged {
    my ($Details) = @_;
    my %Same;
    for my $Line ( split /\n/, $Details || '' ) {
        if ( $Line =~ /\A([A-Za-z0-9_]+):\s+(.+?)\s+unchanged\z/ ) {
            $Same{ lc $1 } = $2;
        }
    }
    return %Same;
}

sub _BelowThreshold {
    my ($Details) = @_;
    my %Below;
    for my $Line ( split /\n/, $Details || '' ) {
        if ( $Line =~ /\A([A-Za-z0-9_]+):\s+(.+?)\s+([0-9]+(?:\.[0-9]+)?)\s*<\s*[0-9.]+\z/ ) {
            $Below{ lc $1 } = { label => $2, confidence => $3 };
        }
    }
    return %Below;
}

sub _HistoryFromTo {
    my ($Text) = @_;
    my @Quoted = $Text =~ /"([^"]*)"/g;
    return ( '', '' ) if @Quoted < 2;
    return ( $Quoted[-2], $Quoted[-1] );
}

sub _HistoryNewValue {
    my ($Text) = @_;
    my @Quoted = $Text =~ /"([^"]*)"/g;
    return if !@Quoted;
    return $Quoted[2] if @Quoted >= 4;
    return $Quoted[-1];
}

sub _Pad {
    my ( $Text, $Width ) = @_;
    $Text //= '';
    my $Gap = $Width - length $Text;
    return $Text if $Gap <= 0;
    return $Text . ( ' ' x $Gap );
}

sub _IsOTAIFieldRow {
    my ($Row) = @_;
    return $Row =~ /TicketDynamicFieldUpdate/ && $Row =~ /OTAI[A-Za-z0-9]+/;
}

my $FIELD_COLUMN = 50;

sub _AlignFieldRow {
    my ($Row) = @_;

    my $Text = _RowText($Row);
    my ($Field) = $Text =~ /(OTAI[A-Za-z0-9]+)/;
    return $Row if !$Field;
    my @Quoted = $Text =~ /"([^"]*)"/g;
    return $Row if @Quoted < 2;

    my $LayoutObject   = $Kernel::OM->Get('Kernel::Output::HTML::Layout');
    my $LanguageObject = $LayoutObject->{LanguageObject};
    my $Label          = $LanguageObject->Translate('Dynamic Field');
    my $To             = ( $LayoutObject->{UserLanguage} || '' ) =~ /\Ade/ ? 'zu' : 'to';
    my $Name           = $Field;
    my $Pad            = $FIELD_COLUMN - length $Name;
    $Pad = 1 if $Pad < 1;
    my $Line = $Label . '  ' . $Name . ( ' ' x $Pad )
      . '"' . $Quoted[-2] . '" ' . $To . ' "' . $Quoted[-1] . '"';
    my $Cell = '<td class="OTAIHistoryField" style="font-family:ui-monospace,Consolas,monospace;white-space:pre" title="TicketDynamicFieldUpdate">'
      . _HTMLEscape($Line) . '</td>';
    $Row =~ s{<td title="TicketDynamicFieldUpdate">.*?</td>}{$Cell}s;
    return $Row;
}

sub _RowText {
    my ($HTML) = @_;
    $HTML =~ s/<[^>]+>//g;
    $HTML =~ s/&quot;/"/g;
    $HTML =~ s/&#39;/'/g;
    $HTML =~ s/&lt;/</g;
    $HTML =~ s/&gt;/>/g;
    $HTML =~ s/&amp;/&/g;
    return $HTML;
}

sub _HTMLEscape {
    my ($Value) = @_;
    $Value //= '';
    $Value =~ s{&}{&amp;}g;
    $Value =~ s{<}{&lt;}g;
    $Value =~ s{>}{&gt;}g;
    $Value =~ s{"}{&quot;}g;
    $Value =~ s{'}{&#39;}g;
    return $Value;
}

1;
