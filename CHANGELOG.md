# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.4.0] - 2026-12-07

### Added

- The package now ships a `net11.0` build, and the test suite runs on .NET 11. MIME serialization (`ToMimeString` and the EML writers) finds the internal adapter type in its .NET 11 namespace too. (#440)
- `MailMessageBuilder.To(MailAddress)` adds a recipient with its display name. `To(string address, string displayName)` is now `[Obsolete]`: a call with exactly two strings binds to it and adds one recipient, not two, so the compiler now warns at that call shape. A bare `To(null)` literal is now ambiguous (cast it). The README and XML examples no longer show the two-string call. (#330)

### Fixed

- `ToMimeString()` no longer writes the SMTP pickup-directory envelope (`X-Sender` and one `X-Receiver` line per recipient), which disclosed Bcc recipients in the generated EML text and added two headers to every parse round trip. (#341)
- The NuGet package no longer asks you to accept its MIT licence when you install it. (#381)
- `EmlParser` now drops the whitespace between adjacent RFC 2047 encoded words (RFC 2047 section 6.2) and decodes the bytes of adjacent words in the same charset together, so a long non-ASCII subject or display name that was folded into several encoded words no longer gains spaces or replacement characters. (#370)
- `EmlParser` no longer removes a trailing line break from a base64-encoded single-part body; it is part of the content (only quoted-printable and 7bit/8bit bodies end in a writer-added line break). (#372)
- `EmlParser` no longer throws on a custom header with an empty value (it is skipped, as `MailMessage.Headers` cannot hold one) or with a non-ASCII name (skipped and reported through `ParseWithDiagnostics`; `Strict` mode throws `EmlParseException`). (#339)
- `EmlParser` now decodes RFC 2047 encoded words in the display names of `From`, `To`, `Cc`, `Bcc` and `Reply-To`, so a non-ASCII name survives a `ToMimeString` round trip; a malformed encoded word is kept verbatim and reported, as in the subject. (#365)
- Lenient `EmlParser.Parse` no longer throws on an address header whose angle brackets are empty (for example `Cc: <>`); the address is reported as malformed instead. (#416)
- `EmlParser` no longer throws `ArgumentException` on a header line whose field name is only whitespace (for example a line starting with a bare carriage return); the header is skipped and reported through `ParseWithDiagnostics`, and `Strict` mode throws `EmlParseException`. (#363)
- `EmlParser` no longer drops an address whose quoted display name contains `<` (for example `"Team <ops>" <ops@example.com>`); a quoted display name is now read as a whole before the unquoted form is tried. (#368)
- On .NET Framework, `ToMimeString` no longer doubles a leading `.` on body lines (SMTP dot-stuffing), so its output matches .NET. (#469)

### Documentation

- The `ToMimeString` remarks now say that an ASCII display name containing a double quote or backslash is written unescaped (as `SmtpClient` sends it), and point to `FormatMailAddress` for an escaped form. (#434)
- XML docs list the `FormatException`, file-system and brace-escaping exceptions the builder, collection helpers and parser can throw, and note that `Build()` is single-use, that `Clone()` drains non-seekable source streams, and that the attachment size limits skip non-seekable streams. (#331)

### Internal

- The obsolete `MailMessageBuilder.To(string, string)` overload carries a scoped S1133 suppression with its justification (removal waits for the next major version), clearing code-scanning alert issue #408; no behaviour change. (#432)
- `EmlParser.cs` drops an unused `using` directive that InspectCode flagged (code-scanning alert, issue #409); no behaviour change. (#431)
- The multi-target test projects no longer use implicit usings; every file declares its `using` directives explicitly, so they are required on every target framework. (#281)
- The quoted-printable decoder drops a bounds check that `char.IsSurrogatePair` already makes, and the remaining equivalent mutants carry `Stryker disable once` comments with the reason (issue #280); no behaviour change. (#280)
- The MIME serialization path (`ToMimeString`) is measured by the coverage gate again; only the unreachable reflection-lookup guard, the .NET Framework-only writer constructor (not coverage-instrumented) and the never-called read/seek members of the internal stream wrapper stay excluded. (#333)
- `EmlParser` walks the parts of a multipart body one at a time instead of splitting the whole body into an array first, so only one part copy is live at a time. (#379)
- `InlineHtmlBuilder` infers image content types from `AttachmentFactory` (so `RegisterContentType` registrations apply to inline images too), RFC 2047 Q-encoded headers decode with one buffer instead of several allocations per character, and `AttachmentFactory.TryGetRegisteredContentType` is annotated `[NotNullWhen(true)]` on net8.0+/netstandard2.1. (#334)
- Test projects split xunit.runner.visualstudio by target-framework slot (3.0.1 on net8.0+), scope NU1701 to the .NET Framework slots and drop their stray `<Version>`; the library project documents its C# 14 pin. (#329)
- Source-only cleanup: the per-member "ReSharper disable once" comments on public members are removed and the remaining single-line blocks use braces; no API or behaviour change, except that the obsolete `To(address, displayName)` now treats an empty display name like `From` does. (#335)
- `ToMimeString` keeps its dot-stuffing flag only in the builds that undo dot-stuffing (net462, netstandard2.0), clearing the unused-local InspectCode alerts (issues #473, #477, #478); no behaviour change. (#484)

## [0.3.1] - 2026-08-14

### Fixed
- Code-scanning noise floor: drove open InspectCode findings from 400 to 0 through a mix of real fixes (redundant usings deleted, redundant casts and qualifiers removed, `Cast<object>()` for `string.Format` args in `InlineHtmlBuilder`, `_textBody ?? string.Empty` in `MailMessageBuilder`, dropped defensive `?? new List<>()` on a non-nullable constructor parameter in `ValidationResult`, `using`-statement resource-initialization splits in the integration tests, conditional-compilation guards on the `using System;` / `System.Diagnostics.CodeAnalysis` directives in the `MailAddressExtensions` / `EmlParser` multi-TFM paths) plus narrowly-scoped analyzer opt-outs for a handful of true false positives (`RS0016` for the `extension(MailAddress)` C# 14 members where InspectCode's bundled `PublicApiAnalyzers` version doesn't understand the extension-syntax entries in `PublicAPI.Shipped.txt`; `S8969` / `RedundantSuppressNullableWarningExpression` on `Assert.NotNull` follow-up sites where the `!` is required on net462 / netstandard2.0 but redundant on modern TFMs). `RS0016` / `RS0037` are silenced at test-project and benchmark-project scope in the respective `.editorconfig` files (the `PublicApiAnalyzers` premise — tracking a library's public API — doesn't apply to test or benchmark projects).
- zizmor findings: driven from 5 to 0. Four `template-injection` alerts in `codeql.yaml` fixed by moving step-outcome inlines into an `env:` block (the values reach the pwsh script through the data channel, not template expansion). One `superfluous-actions` alert on `release.yaml` documented as an accepted design choice in `.github/zizmor.yml` — `softprops/action-gh-release` is the fleet-canonical glob-matched multi-file uploader.
- Line-ending drift: `docfx_project/docfx.json` was committed to git with CRLF while `.gitattributes` declares `* text=auto eol=lf`, leaving the file permanently dirty on Windows worktrees. Renormalized to LF via `git add --renormalize`.

## [0.3.0] - 2026-07-07

### Changed
- `AttachmentCollection.TotalSize()` (and therefore `ExceedsLimit()`) is now allocation-free — an index-based loop replaces the LINQ `Where`/`Sum`, removing the iterator, delegate, and boxed-enumerator allocations.

### Added
- Trim / Native-AOT compatibility: the library is marked `IsAotCompatible` and its one reflection-based API, `ToMimeString`, is annotated `[RequiresUnreferencedCode]` / `[RequiresDynamicCode]` so trimmed / `PublishAot` consumers get a compile-time warning instead of a publish-time failure. A Native AOT smoke consumer runs in CI to verify the rest of the surface survives trimming and AOT.
- `EmlParserOptions` with a `Strict` mode: `EmlParser.Parse`/`ParseFile`/`ParseFileAsync` overloads that throw `EmlParseException` on the first malformed construct (address, undecodable transfer encoding, or malformed RFC 2047 encoded word) instead of skipping it.
- `EmlParser.ParseWithDiagnostics`, returning a `ParseResult` that carries the best-effort message plus the list of skipped constructs as `ValidationIssue`s.

## [0.2.0] - 2026-07-06

### Added
- BenchmarkDotNet baseline project covering the EML parser, MIME serialization, and attachment factory, with results published to an interactive chart on the docs site.
- Integration test suite covering `ToMimeString` → `EmlParser.Parse` round trips, on-disk `.eml` file I/O, and `MailMessageBuilder` / `InlineHtmlBuilder` composition.
- NuGet package search tags and a package icon.

### Changed
- Quoted-printable decoding rewritten as a single pass, cutting allocations by roughly 7.7x on large bodies (a 100 KB body drops from ~7.4 MB to ~1 MB allocated). Parser regular expressions are now static compiled instances.
- `ToMimeString` serializes with a single buffer copy instead of two.
- `MailMessage.Clone` copies `ContentType` by property rather than round-tripping it through a string.
- `MailMessageBuilder.Build` now reports every missing required field (From address and recipients) in a single exception message instead of surfacing them one rebuild at a time.
- README rewritten to document the full public API surface; repository contributor and AI-assistant guidance corrected to describe this library.

### Removed
- Removed an example project that had been carried over unchanged from another library, along with unused `using` directives and dead helpers in the test projects.

### Fixed
- `ToMimeString` → `EmlParser.Parse` round trips are now idempotent. Previously each cycle appended a trailing blank line to the body; the parser now trims the single wire-format line break that terminates the final body line. **Behavior change:** a body parsed back from `ToMimeString` output no longer carries an extra trailing CRLF.
- Restored an explicit, pinned `AssemblyVersion` so .NET Framework consumers do not need new binding redirects on every patch release (`FileVersion` and the informational version continue to carry the release version).
- Documented `EmlParser`'s lenient parsing contract: malformed addresses are skipped and a malformed `From` header leaves `MailMessage.From` null — pair with `Validate()` to detect what a lenient parse dropped.

## [0.1.0] - 2026-05-02

### Added
- Initial release: `MailMessageBuilder`, `EmlParser` (parse and serialize EML/MIME), `MailMessageExtensions` (`Validate`, `Clone`, `ToMimeString`), `AttachmentFactory`, `InlineHtmlBuilder`, `MailAddress.TryParse`, and attachment / address collection helpers.

[Unreleased]: https://github.com/Chris-Wolfgang/System.Mail-Extensions/compare/v0.4.0...HEAD
[0.4.0]: https://github.com/Chris-Wolfgang/System.Mail-Extensions/compare/v0.3.1...v0.4.0
[0.3.1]: https://github.com/Chris-Wolfgang/System.Mail-Extensions/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/Chris-Wolfgang/System.Mail-Extensions/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/Chris-Wolfgang/System.Mail-Extensions/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/Chris-Wolfgang/System.Mail-Extensions/releases/tag/v0.1.0
