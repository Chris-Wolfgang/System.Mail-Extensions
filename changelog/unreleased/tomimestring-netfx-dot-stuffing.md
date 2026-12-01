type: fix

On .NET Framework, `ToMimeString` no longer doubles a leading `.` on body lines (SMTP dot-stuffing), so its output matches .NET.
