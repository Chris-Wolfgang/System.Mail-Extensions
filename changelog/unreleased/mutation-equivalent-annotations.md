type: internal

The quoted-printable decoder drops a bounds check that `char.IsSurrogatePair` already makes, and the remaining equivalent mutants carry `Stryker disable once` comments with the reason (issue #280); no behaviour change.
