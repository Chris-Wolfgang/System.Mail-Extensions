type: internal

`ToMimeString` keeps its dot-stuffing flag only in the builds that undo dot-stuffing (net462, netstandard2.0), clearing the unused-local InspectCode alerts (issues #473, #477, #478); no behaviour change.
