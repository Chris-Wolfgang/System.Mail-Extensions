# Wolfgang.Extensions.Mail

[![NuGet](https://img.shields.io/nuget/v/Wolfgang.Extensions.Mail.svg?logo=nuget&label=NuGet)](https://www.nuget.org/packages/Wolfgang.Extensions.Mail/)
[![Downloads](https://img.shields.io/nuget/dt/Wolfgang.Extensions.Mail.svg?logo=nuget&label=downloads)](https://www.nuget.org/packages/Wolfgang.Extensions.Mail/)
[![PR build](https://img.shields.io/github/actions/workflow/status/Chris-Wolfgang/System.Mail-Extensions/pr.yaml?branch=main&label=PR%20build&logo=github)](https://github.com/Chris-Wolfgang/System.Mail-Extensions/actions/workflows/pr.yaml)
[![release](https://img.shields.io/github/actions/workflow/status/Chris-Wolfgang/System.Mail-Extensions/release.yaml?event=release&label=release&logo=github)](https://github.com/Chris-Wolfgang/System.Mail-Extensions/actions/workflows/release.yaml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![.NET](https://img.shields.io/badge/.NET-Multi--Targeted-purple.svg)](https://dotnet.microsoft.com/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?logo=github)](https://github.com/Chris-Wolfgang/System.Mail-Extensions)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/Chris-Wolfgang/System.Mail-Extensions/badge)](https://scorecard.dev/viewer/?uri=github.com/Chris-Wolfgang/System.Mail-Extensions)

Extension methods and helpers for `System.Net.Mail`: a fluent message builder, an EML parser and serializer, message validation and cloning, attachment factories with content-type inference, inline-HTML image embedding, and collection conveniences.

Full API documentation: <https://chris-wolfgang.github.io/System.Mail-Extensions/>

## Installation

```bash
dotnet add package Wolfgang.Extensions.Mail
```

## Features

### Build messages fluently — `MailMessageBuilder`

```csharp
using System.Net.Mail;
using Wolfgang.Extensions.Mail;

using var message = new MailMessageBuilder()
    .From("sender@example.com", "Sender Name")
    .To("alice@example.com", "bob@example.com", "carol@example.com")
    .To(new MailAddress("dave@example.com", "Dave Jones"))
    .Cc("archive@example.com")
    .Subject("Monthly Report")
    .PlainTextBody("The report is attached.")
    .HtmlBody("<h1>Report</h1><p>The report is attached.</p>")
    .Attach("report.pdf")
    .Build();
```

`To` takes any number of addresses, but a call with exactly **two** strings binds to the obsolete `To(address, displayName)` overload and adds one recipient; pass a `MailAddress` for a display name, an array, or chain `To` calls.

`Build()` throws `InvalidOperationException` if the message has no From address or no recipient, reporting every missing part in one message. Also available: `Bcc`, `ReplyTo`, `SenderAddress`, `Priority`, `DeliveryNotification`, `BodyEncoding`, `SubjectEncoding`, `Header`, and `Attach` overloads for byte arrays and streams.

### Parse EML files — `EmlParser`

Parse RFC 2822 / MIME content — including multipart bodies, base64 and quoted-printable transfer encodings, attachments, and RFC 2047 encoded-word headers — into a `MailMessage`:

```csharp
using var fromString = EmlParser.Parse(emlContent);
using var fromFile   = EmlParser.ParseFile("message.eml");
using var fromFileAsync = await EmlParser.ParseFileAsync("message.eml", cancellationToken);
```

Parsing is deliberately **lenient**, because real-world EML files routinely contain malformed headers: an address that cannot be parsed is skipped, and a malformed `From` header leaves `message.From` null.

#### Strict mode and diagnostics — `EmlParserOptions`

To reject malformed input instead of skipping it, parse in **strict** mode — the parser throws an `EmlParseException` (a `FormatException`) on the first malformed construct:

```csharp
using var message = EmlParser.Parse(emlContent, new EmlParserOptions { Strict = true });
// throws EmlParseException on a malformed address, undecodable body part, or malformed encoded word
```

To see what a lenient parse dropped without throwing, use `ParseWithDiagnostics`, which returns the message alongside a list of skipped constructs:

```csharp
ParseResult result = EmlParser.ParseWithDiagnostics(emlContent);
if (result.HasIssues)
{
    foreach (ValidationIssue issue in result.Issues)
    {
        Console.WriteLine($"{issue.PropertyName}: {issue.Message}");
    }
}
// result.Message is still populated best-effort (well-formed parts are kept)
```

Both `ParseFile` and `ParseFileAsync` have matching `EmlParserOptions` overloads.

### Serialize to EML — `ToMimeString()`

```csharp
string eml = message.ToMimeString();
await File.WriteAllTextAsync("message.eml", eml);
```

Produces a complete RFC 2822 MIME document, round-trippable through `EmlParser.Parse`.

> **Trimming / Native AOT:** `ToMimeString` is the one API that is **not** trim- or AOT-safe — it uses reflection to reach the framework's internal MIME writer, so it's annotated `[RequiresUnreferencedCode]` / `[RequiresDynamicCode]` and will warn at compile time in a trimmed or `PublishAot` app. Everything else in the library is trim/AOT-safe (verified by a Native AOT smoke in CI).

### Validate messages — `Validate()`

```csharp
var result = message.Validate(new ValidationOptions
{
    RequireSubject = true,
    RequireBody = true,
    MaxAttachmentSizeBytes = 10 * 1024 * 1024,
    MaxTotalAttachmentSizeBytes = 25 * 1024 * 1024
});

if (!result.IsValid)
{
    foreach (var issue in result.Errors)
    {
        Console.WriteLine($"{issue.PropertyName}: {issue.Message}");
    }
}
```

`ValidationResult` exposes `IsValid`, `Errors`, `Warnings`, and `AllIssues`. Calling `Validate()` without options reports a missing From address or missing recipients as errors, and an empty subject or body as warnings (options promote those to errors via `RequireSubject`/`RequireBody`).

### Deep-copy messages — `Clone()`

```csharp
using var clone = original.Clone();
clone.To.Add("extra@example.com");   // original is unchanged
```

Copies addresses, headers, bodies, alternate views, linked resources, and attachments (with independent streams). A non-seekable attachment stream is read to its end by the copy, so the original attachment cannot be sent afterwards; seekable streams are rewound and left where they were.

### Create attachments — `AttachmentFactory`

```csharp
var fromBytes  = AttachmentFactory.FromBytes(pdfBytes, "report.pdf");
var fromBase64 = AttachmentFactory.FromBase64(base64Content, "photo.jpg");
var fromStream = AttachmentFactory.FromStream(stream, "data.csv");
```

Content types are inferred from the file extension. The registry is extensible:

```csharp
AttachmentFactory.RegisterContentType(".heic", "image/heic");
string contentType = AttachmentFactory.InferContentType("photo.heic");   // "image/heic"
bool known = AttachmentFactory.TryGetRegisteredContentType(".heic", out var registered);
```

### Inline HTML images — `InlineHtmlBuilder`

Build an HTML `AlternateView` with embedded images wired up via Content-IDs — `{0}`, `{1}`, … placeholders are filled in the order images are embedded:

```csharp
var view = new InlineHtmlBuilder()
    .Html("<h1>Report</h1><img src='cid:{0}' />")
    .EmbedImage("chart.png")
    .Build();

message.AlternateViews.Add(view);
```

`EmbedImage` overloads accept a file path, a byte array, or a stream.

### Parse addresses safely — `MailAddress.TryParse`

Extension members that backfill `MailAddress.TryCreate` on frameworks that lack it (on .NET 5+ they delegate to the built-in):

```csharp
if (MailAddress.TryParse("user@example.com", out var address))
{
    Console.WriteLine(address.Address);
}

MailAddress.TryParse("user@example.com", "Display Name", out var withName);
```

### Attachment collection helpers

```csharp
message.Attachments.AddRange(attachment1, attachment2);       // params, enumerable,
message.Attachments.AddRange("report.pdf", "data.csv");       // file paths, or
message.Attachments.AddRange(filePathList);                   // enumerable of paths

long totalBytes = message.Attachments.TotalSize();
bool tooBig = message.Attachments.ExceedsLimit(25 * 1024 * 1024);
```

### Address collection helpers

```csharp
message.To.AddRange("alice@example.com", "bob@example.com");
message.CC.AddRange(mailAddressList);

string formatted = message.To.ToFormattedString();
// "Alice Smith" <alice@example.com>; bob@example.com

string one = new MailAddress("alice@example.com", "Alice Smith").FormatMailAddress();
```

## 🎯 Supported Frameworks

This library targets:

- **.NET Framework:** 4.6.2
- **.NET Standard:** 2.0, 2.1
- **.NET:** 8.0, 9.0, 10.0

See the [NuGet package page](https://www.nuget.org/packages/Wolfgang.Extensions.Mail/) for the authoritative per-TFM compatibility matrix.

**Test matrix.** Every pull request runs the test suite on five legs and all five must pass: Linux x64, Linux ARM64, Windows x64, Windows ARM64 and macOS ARM64. Windows x64 runs every target framework (the only leg with .NET Framework); Linux x64 runs .NET 5.0 and later; the three ARM64 legs run .NET 6.0 and later.

## 🛠️ Building from Source

### Prerequisites
- [.NET 11.0 SDK](https://dotnet.microsoft.com/download) or later (pinned by `global.json`) - a build-tool requirement only; see *Supported Frameworks* for the frameworks your own project can target
- [PowerShell 7](https://github.com/PowerShell/PowerShell) (`pwsh`) for the scripts under `scripts/`

### Build Steps

```bash
# Clone the repository
git clone https://github.com/Chris-Wolfgang/System.Mail-Extensions.git
cd System.Mail-Extensions

# Restore dependencies
dotnet restore

# Build the solution
dotnet build --configuration Release

# Run tests
dotnet test --configuration Release

# Run code formatting
pwsh ./scripts/format.ps1

# Run the PR workflow's Windows stage locally (build, tests on every TFM, coverage gates, DevSkim, gitleaks)
pwsh ./scripts/build-pr.ps1
```

### Verify the build

Releases are reproducible: rebuilding a release tag on Windows with the same .NET SDK feature band
produces byte-identical DLLs and PDBs, and every GitHub Release carries a
`reproducible-build-manifest.json` with their expected SHA-256 hashes. The procedure (tooling,
build command, comparison script, how to report a mismatch or publish a verification attestation)
is in [docs/REPRODUCIBLE-BUILD.md](docs/REPRODUCIBLE-BUILD.md).



## License

This project is licensed under the [MIT License](LICENSE).
