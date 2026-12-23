# --
# Classification attributes shared by the sidebar and history.
# --
package Kernel::Output::HTML::OTAIClassification::Attributes;

use strict;
use warnings;

sub List {
    require Kernel::Output::HTML::OTAIClassification::Registry;
    return Kernel::Output::HTML::OTAIClassification::Registry::List();
}

1;
