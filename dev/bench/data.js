window.BENCHMARK_DATA = {
  "lastUpdate": 1798163444962,
  "repoUrl": "https://github.com/Chris-Wolfgang/System.Mail-Extensions",
  "entries": {
    "BenchmarkDotNet": [
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd4f83580c750478b83a3e2ca7a8480a9764e63b",
          "message": "Merge pull request #229 from Chris-Wolfgang/vNext\n\nrelease: v0.3.1 — maintenance (code-scanning noise floor → 0)",
          "timestamp": "2026-08-14T12:17:46-04:00",
          "tree_id": "cc2eb44e27f888795e3d3bd78880a8ef9d8c0b4b",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/fd4f83580c750478b83a3e2ca7a8480a9764e63b"
        },
        "date": 1786724401030,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 1151.2950859069824,
            "unit": "ns",
            "range": "± 12.826297123551681"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 3171.890698750814,
            "unit": "ns",
            "range": "± 6.4703024099176085"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 1095.9748522440593,
            "unit": "ns",
            "range": "± 3.1678395808827635"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 2064337.2721354167,
            "unit": "ns",
            "range": "± 5034.723202293667"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 3578.3026898701987,
            "unit": "ns",
            "range": "± 54.70697140613589"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 8694.725596110025,
            "unit": "ns",
            "range": "± 128.62042657096833"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 14753.549296061197,
            "unit": "ns",
            "range": "± 81.18259641360099"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 7120.028167724609,
            "unit": "ns",
            "range": "± 94.35443145546125"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 53483.4209391276,
            "unit": "ns",
            "range": "± 2290.434777510667"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 299222.2024739583,
            "unit": "ns",
            "range": "± 21698.160766548906"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 731997.3248697916,
            "unit": "ns",
            "range": "± 14665.724980507885"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 398253.966796875,
            "unit": "ns",
            "range": "± 11986.46340631528"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 14168.677510579428,
            "unit": "ns",
            "range": "± 425.10929721976896"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 2025.4469731648762,
            "unit": "ns",
            "range": "± 5.765237650915686"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 934043.390625,
            "unit": "ns",
            "range": "± 2331.4936652116903"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 8808.226399739584,
            "unit": "ns",
            "range": "± 43.998631587481626"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9234cdbfd529dc522af0685a8b47bbddcb7edd0a",
          "message": "Merge pull request #231 from Chris-Wolfgang/chore/bump-baseline-to-0.3.1\n\nchore(release): advance PackageValidationBaselineVersion to 0.3.1",
          "timestamp": "2026-08-16T10:10:38-04:00",
          "tree_id": "3c20bf6ff87a8fe6ddf793fd9574ee5fc1143053",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/9234cdbfd529dc522af0685a8b47bbddcb7edd0a"
        },
        "date": 1786889565908,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 1297.9579855600994,
            "unit": "ns",
            "range": "± 8.269310510271385"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 3165.765427271525,
            "unit": "ns",
            "range": "± 67.51110445066485"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 1245.7166970570881,
            "unit": "ns",
            "range": "± 32.42204667448257"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1996174.1041666667,
            "unit": "ns",
            "range": "± 16496.95156424684"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 3999.112836201986,
            "unit": "ns",
            "range": "± 74.67954100275153"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 9325.586130777994,
            "unit": "ns",
            "range": "± 118.35029524614309"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 14432.4443359375,
            "unit": "ns",
            "range": "± 110.25343855011083"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 7304.954650878906,
            "unit": "ns",
            "range": "± 16.72793980435273"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 62204.38175455729,
            "unit": "ns",
            "range": "± 1284.2361973677037"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 285766.1207682292,
            "unit": "ns",
            "range": "± 11571.930251624366"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 706278.9147135416,
            "unit": "ns",
            "range": "± 16678.54169059469"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 382114.9078776042,
            "unit": "ns",
            "range": "± 11685.635861720883"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 18152.321126302082,
            "unit": "ns",
            "range": "± 835.0251452753056"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 2204.026226043701,
            "unit": "ns",
            "range": "± 9.740040747120933"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 977504.76171875,
            "unit": "ns",
            "range": "± 37428.37714771678"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 11620.247904459635,
            "unit": "ns",
            "range": "± 306.38254818074785"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41fc580b1563c143d1385f40530b9e4c9dbdd8d3",
          "message": "ci: pin every workflow action to a commit SHA with an exact # vX.Y.Z comment (#249)\n\nRan repo-template's scripts/pin-actions.ps1 -PinTags: tag references become\nSHA pins and major-only comments (# v7) become the exact tag on the pinned\ncommit (# v7.0.1), so zizmor's ref-version-mismatch stops firing when the\nmajor tag moves on. Only the ref/comment text changed. Dependabot keeps the\nprecision it finds, so this stays converted.\n\n20 already exact, 30 line(s) rewritten, 0 tag reference(s), 0 pinned SHA(s) with no tag\n\nRefs Chris-Wolfgang/repo-template#447\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T22:10:51-04:00",
          "tree_id": "d9a2fe7f3654e86437373d9b99c8049ff4b97f44",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/41fc580b1563c143d1385f40530b9e4c9dbdd8d3"
        },
        "date": 1789611178076,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 1334.7245928446453,
            "unit": "ns",
            "range": "± 4.1186966777828555"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 3250.1852480570474,
            "unit": "ns",
            "range": "± 28.61718386533947"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 1326.3064047495525,
            "unit": "ns",
            "range": "± 11.206107927641023"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 2106262.625,
            "unit": "ns",
            "range": "± 20763.082502699737"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 4129.119361877441,
            "unit": "ns",
            "range": "± 43.2144844440388"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 10893.31923421224,
            "unit": "ns",
            "range": "± 487.9091677384927"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 15641.442372639975,
            "unit": "ns",
            "range": "± 298.6426514045888"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 7616.546401977539,
            "unit": "ns",
            "range": "± 118.25730437463932"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 64783.85900878906,
            "unit": "ns",
            "range": "± 3253.9268574394696"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 321753.103515625,
            "unit": "ns",
            "range": "± 7376.969600305818"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 795073.6927083334,
            "unit": "ns",
            "range": "± 44296.34608685252"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 411148.0302734375,
            "unit": "ns",
            "range": "± 14693.16974959754"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 19031.598510742188,
            "unit": "ns",
            "range": "± 485.585782371495"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 2316.392021179199,
            "unit": "ns",
            "range": "± 22.102995528086232"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 1043476.7877604166,
            "unit": "ns",
            "range": "± 13795.157063957466"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 13485.942993164062,
            "unit": "ns",
            "range": "± 230.21348201852715"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "be6681ad5285a45e068e18716840e6a8418b4cdc",
          "message": "build(deps): bump the github-actions group with 4 updates (#279)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [benchmark-action/github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `benchmark-action/github-action-benchmark` from 1.22.1 to 1.22.2\n- [Release notes](https://github.com/benchmark-action/github-action-benchmark/releases)\n- [Changelog](https://github.com/benchmark-action/github-action-benchmark/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/benchmark-action/github-action-benchmark/compare/v1.22.1...4322e5726e6334590d251fc4f92bec0efafc45dc)\n\nUpdates `github/codeql-action/init` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `github/codeql-action/analyze` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: benchmark-action/github-action-benchmark\n  dependency-version: 1.22.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-10T19:07:39-04:00",
          "tree_id": "4488a82616c9bb5181f5123dd287fb301d8c3923",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/be6681ad5285a45e068e18716840e6a8418b4cdc"
        },
        "date": 1791674405193,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 1259.8207467397053,
            "unit": "ns",
            "range": "± 9.898382492673761"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 2869.6468772888184,
            "unit": "ns",
            "range": "± 4.088002515983742"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 1213.555311203003,
            "unit": "ns",
            "range": "± 4.768205465943477"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1599508.8151041667,
            "unit": "ns",
            "range": "± 5835.545682722028"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 3888.9423344930015,
            "unit": "ns",
            "range": "± 16.87381087022711"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 9500.758117675781,
            "unit": "ns",
            "range": "± 51.04439184633617"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 15318.179077148438,
            "unit": "ns",
            "range": "± 54.73461022154276"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 7410.6451365153,
            "unit": "ns",
            "range": "± 53.59366863693846"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 57912.75821940104,
            "unit": "ns",
            "range": "± 3354.430960929304"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 259191.9208984375,
            "unit": "ns",
            "range": "± 3899.672253441476"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 725468.4713541666,
            "unit": "ns",
            "range": "± 4386.141010350908"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 407289.7291666667,
            "unit": "ns",
            "range": "± 13699.604970551854"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 16612.610616048176,
            "unit": "ns",
            "range": "± 71.6288473167915"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 2065.6650060017905,
            "unit": "ns",
            "range": "± 3.414965875048901"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 959079.91015625,
            "unit": "ns",
            "range": "± 11015.146688375125"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 13294.770161946615,
            "unit": "ns",
            "range": "± 591.5247342155433"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df7cf87080fe0e08db3ab23e6f5962e8b685ab9f",
          "message": "test: tighter assertions and the missing cases from the review (#332)\n\n- EmlParserTests: malformed From asserts From is null; malformed base64\n  asserts the raw body; three Contains -> Equal (HTML body, QP body,\n  folded subject); #if NETFRAMEWORK instead of NETSTANDARD2_0||NETFRAMEWORK.\n- Validate: exactly two errors. ToMimeString: assert the header lines.\n- New: FormatMailAddress quote and backslash escaping, ExceedsLimit at the\n  exact boundary, InlineHtmlBuilder undoubled brace -> FormatException and\n  doubled braces -> single braces.\n- S8969 pragma comments name the .NET Framework TFMs (no netstandard2.0\n  test target).\n- Benchmarks dispose the parsed/cloned message per iteration.\n\nRefs #308\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T11:59:30-05:00",
          "tree_id": "bdbcdfd7d5a2a7f2ec8a8854fc4e2c8b01406e0a",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/df7cf87080fe0e08db3ab23e6f5962e8b685ab9f"
        },
        "date": 1793898113915,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 1260.3812478383381,
            "unit": "ns",
            "range": "± 27.213205197128833"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 2940.491288503011,
            "unit": "ns",
            "range": "± 83.90581009166168"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 1240.9169457753499,
            "unit": "ns",
            "range": "± 2.5195872181898684"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1638632.8671875,
            "unit": "ns",
            "range": "± 22677.13247110905"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 4043.7409439086914,
            "unit": "ns",
            "range": "± 54.95674290167176"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 9462.330301920572,
            "unit": "ns",
            "range": "± 59.44587376665642"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 15648.731852213541,
            "unit": "ns",
            "range": "± 227.00907735097996"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 7563.2187093098955,
            "unit": "ns",
            "range": "± 77.10590797847497"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 60816.8857828776,
            "unit": "ns",
            "range": "± 545.3969537608165"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 268301.3766276042,
            "unit": "ns",
            "range": "± 2733.2790442886544"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 687031.6705729166,
            "unit": "ns",
            "range": "± 9658.617530499328"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 406083.5895182292,
            "unit": "ns",
            "range": "± 5267.777118497223"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 17428.36181640625,
            "unit": "ns",
            "range": "± 1312.2448912364675"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 2203.6873054504395,
            "unit": "ns",
            "range": "± 24.05863044111647"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 944432.673828125,
            "unit": "ns",
            "range": "± 17472.12559400253"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 12933.690633138021,
            "unit": "ns",
            "range": "± 199.96648276339806"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30a0198eb5dbedef248cccdfaa7c8cd2de07d8d3",
          "message": "ci: raise the coverage gates to src 95 % / tests 100 % (protected-only) (#337)\n\n* ci: raise the coverage gates to src 95 % / tests 100 % (pr.yaml, release.yaml, build-pr.ps1)\n\npr.yaml: CODECOV_MINIMUM 90 -> 95, CODECOV_TEST_MINIMUM 94 -> 100 (the\nrepository floor comment goes with it); the 90 % step names and fallbacks\nfollow. release.yaml and build-pr.ps1 defaults: 90 -> 95 (both already\nheld tests at 100). Possible now that Tests.Unit is at 100 % (the PR\nbelow) and src is at 97.7 %.\n\nRefs #284\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* ci(pr): coverage step names carry no percentage\n\nThe coverage steps are now just 'Enforce coverage thresholds' and the\nStage 1 summary line says 'coverage gate'; the values live only in the\nenv block (CODECOV_MINIMUM / CODECOV_TEST_MINIMUM), so changing a\nthreshold never means renaming a step. Step names are not required-check\ncontexts (job names are), so the ruleset is unaffected. Same change as\nChris-Wolfgang/repo-template#795.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T13:48:53-05:00",
          "tree_id": "c0760e91725671631e6f75de082eaf7174b8cb84",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/30a0198eb5dbedef248cccdfaa7c8cd2de07d8d3"
        },
        "date": 1793904681631,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 909.5083325703939,
            "unit": "ns",
            "range": "± 6.837943571124572"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 2579.0172589619956,
            "unit": "ns",
            "range": "± 68.46531860366599"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 902.2922919591268,
            "unit": "ns",
            "range": "± 11.049610364867304"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1605377.4921875,
            "unit": "ns",
            "range": "± 8406.43488178048"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 2888.0799992879233,
            "unit": "ns",
            "range": "± 65.41665827905074"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 7110.499542236328,
            "unit": "ns",
            "range": "± 65.55219362886211"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 11569.16431681315,
            "unit": "ns",
            "range": "± 242.71735783837082"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 5437.491947174072,
            "unit": "ns",
            "range": "± 105.60039689491724"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 49245.29890950521,
            "unit": "ns",
            "range": "± 952.2698728906453"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 229705.90966796875,
            "unit": "ns",
            "range": "± 3526.2803297694863"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 558224.234375,
            "unit": "ns",
            "range": "± 11063.188057957374"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 322470.65218098956,
            "unit": "ns",
            "range": "± 14251.936612761274"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 10936.326436360678,
            "unit": "ns",
            "range": "± 605.4921149348382"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 1628.6477495829265,
            "unit": "ns",
            "range": "± 24.926119489785513"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 713540.185546875,
            "unit": "ns",
            "range": "± 21482.75081301931"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 6620.791585286458,
            "unit": "ns",
            "range": "± 56.979356217388684"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1389851701a52b62e06ba683fd5da13aa7d517a9",
          "message": "fix(parser): skip empty custom headers; report a non-ASCII header name (#339)\n\nApplyCustomHeaders copied every non-standard header into\nMailMessage.Headers, which throws ArgumentException for an empty value\n(X-Foo:) and FormatException for a non-ASCII name, so the lenient Parse\nthrew on both (net462, net6.0 and net10.0 alike). Empty custom headers\nare now skipped; a malformed name is skipped and reported through the\nparse context (diagnostic, or EmlParseException in Strict mode).\n\nRefs #338\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-05T16:42:27-05:00",
          "tree_id": "93ce03cf7a20c0dea2adcb4dbe2658471d2d8f3e",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/1389851701a52b62e06ba683fd5da13aa7d517a9"
        },
        "date": 1793915099171,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 1206.6930885314941,
            "unit": "ns",
            "range": "± 5.227717713185458"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 3135.4012616475425,
            "unit": "ns",
            "range": "± 23.10405667425858"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 1232.81742477417,
            "unit": "ns",
            "range": "± 12.937757458345446"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1945550.2682291667,
            "unit": "ns",
            "range": "± 7755.764732916495"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 3832.697504679362,
            "unit": "ns",
            "range": "± 52.510745058577065"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 8934.513580322266,
            "unit": "ns",
            "range": "± 64.04866186389742"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 14369.565673828125,
            "unit": "ns",
            "range": "± 246.70688230364706"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 7061.132146199544,
            "unit": "ns",
            "range": "± 16.126393430014552"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 64210.5752360026,
            "unit": "ns",
            "range": "± 1762.3186965633543"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 274639.6077473958,
            "unit": "ns",
            "range": "± 15746.786415895649"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 663963.1217447916,
            "unit": "ns",
            "range": "± 8674.568872223632"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 380057.14892578125,
            "unit": "ns",
            "range": "± 3132.40699665563"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 17936.111938476562,
            "unit": "ns",
            "range": "± 1095.3550011596121"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 2364.723066965739,
            "unit": "ns",
            "range": "± 19.51043078120395"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 911841.4622395834,
            "unit": "ns",
            "range": "± 15816.345957212669"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 9844.643005371094,
            "unit": "ns",
            "range": "± 111.0162385576623"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8c9135ebc96efb34e4b5774af04b52fcd63db81c",
          "message": "ci: weekly fuzz workflow for the Tests.Fuzz properties (fuzz.yaml) (#374)\n\nRuns tests/Wolfgang.Extensions.Mail.Tests.Fuzz weekly (Monday 04:17 UTC) and\non demand with 100,000 cases and a 300-second budget per property (inputs\nfor both, plus a seed to replay a finding through FUZZ_SEED). The verdict\ncomes from the TRX counters, so a build or adapter failure fails the run\nwithout filing anything. The log and TRX are uploaded as the fuzz-results\nartifact (the seed is the durable record); a failing property files one\n\"Fuzz finding\" issue, or comments on the open one, and fails the run.\nShape from DateTime-Extensions' fuzz.yaml.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T13:55:08-05:00",
          "tree_id": "8e4493cbee8fdc93fa5d962791a4e884caecd7b9",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/8c9135ebc96efb34e4b5774af04b52fcd63db81c"
        },
        "date": 1793991816737,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 1240.1854832967122,
            "unit": "ns",
            "range": "± 30.38844405673216"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 3042.723808288574,
            "unit": "ns",
            "range": "± 53.304726298425706"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 1186.9655793507893,
            "unit": "ns",
            "range": "± 11.81940812712802"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1922449.7643229167,
            "unit": "ns",
            "range": "± 7250.178602157927"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 3817.928398132324,
            "unit": "ns",
            "range": "± 2.069999319173819"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 9217.017313639322,
            "unit": "ns",
            "range": "± 95.47253737148883"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 13792.524007161459,
            "unit": "ns",
            "range": "± 194.8807826882336"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 7101.697977701823,
            "unit": "ns",
            "range": "± 44.10248967100666"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 61778.90376790365,
            "unit": "ns",
            "range": "± 1080.149607531009"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 292046.2311197917,
            "unit": "ns",
            "range": "± 24065.040199417832"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 684811.515625,
            "unit": "ns",
            "range": "± 20018.730164625504"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 397134.5615234375,
            "unit": "ns",
            "range": "± 8916.33551154258"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 14459.451334635416,
            "unit": "ns",
            "range": "± 232.41060437693554"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 2257.4896659851074,
            "unit": "ns",
            "range": "± 4.596847614176722"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 906286.9010416666,
            "unit": "ns",
            "range": "± 12796.220935793719"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 9101.76889038086,
            "unit": "ns",
            "range": "± 46.618526142406026"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71e77cd704319438d9e9f04a89824a2ee7933340",
          "message": "chore(pack): stop requiring licence acceptance for the MIT package (#381)\n\nPackageRequireLicenseAcceptance=True makes Visual Studio show an\naccept-licence prompt on install. MIT does not require acceptance, so the\nprompt is only friction.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T17:07:13-05:00",
          "tree_id": "959915f92afd3b069f6d47c51d3f4f42a1d15181",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/71e77cd704319438d9e9f04a89824a2ee7933340"
        },
        "date": 1794176230933,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 833.0758169492086,
            "unit": "ns",
            "range": "± 8.057879301208722"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 2488.907283782959,
            "unit": "ns",
            "range": "± 86.3312622497535"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 847.6525402069092,
            "unit": "ns",
            "range": "± 3.112381272219609"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1634791.4244791667,
            "unit": "ns",
            "range": "± 2397.1618725299227"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 2808.4318466186523,
            "unit": "ns",
            "range": "± 8.772563503279926"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 6627.351888020833,
            "unit": "ns",
            "range": "± 25.0963572332266"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 10646.17855834961,
            "unit": "ns",
            "range": "± 59.23892886555841"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 5184.408594767253,
            "unit": "ns",
            "range": "± 16.70759256330853"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 45006.83692423502,
            "unit": "ns",
            "range": "± 182.41092312859004"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 239225.78873697916,
            "unit": "ns",
            "range": "± 351.83943108205244"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 570896.1663411459,
            "unit": "ns",
            "range": "± 24655.053653742394"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 307356.6044921875,
            "unit": "ns",
            "range": "± 1221.9797324125666"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 9658.440724690756,
            "unit": "ns",
            "range": "± 334.0940875031738"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 1573.4346917470295,
            "unit": "ns",
            "range": "± 10.849154601719649"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 705203.8177083334,
            "unit": "ns",
            "range": "± 2412.042544748327"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 6536.580581665039,
            "unit": "ns",
            "range": "± 30.338274068723244"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8b091d4d8be5062b3e369b5b8b1c7ce9946959e9",
          "message": "chore(editorconfig): VSTHRD111 comment points at CA2007 instead of contradicting it (#380)\n\nThe global comment said ConfigureAwait is \"not needed in library code\ntargeting modern .NET\", while the src/ section enforces it with CA2007\nbecause net462/netstandard2.0 ship. Comment only; severity unchanged. The\nlast open item of #306.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T18:50:32-05:00",
          "tree_id": "e8b9be0a08749845b80afc4ff840cc47c37beb77",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/8b091d4d8be5062b3e369b5b8b1c7ce9946959e9"
        },
        "date": 1794181976442,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 928.5433190663656,
            "unit": "ns",
            "range": "± 7.234730634742571"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 2558.369659423828,
            "unit": "ns",
            "range": "± 19.544151796863556"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 972.1802132924398,
            "unit": "ns",
            "range": "± 27.57390670721911"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1654210.0416666667,
            "unit": "ns",
            "range": "± 8771.577883902608"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 3257.3720105489097,
            "unit": "ns",
            "range": "± 27.75552259588802"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 6044.077499389648,
            "unit": "ns",
            "range": "± 56.569761001281925"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 10109.343856811523,
            "unit": "ns",
            "range": "± 59.43384815691103"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 6039.444338480632,
            "unit": "ns",
            "range": "± 217.03970541888208"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 46641.84266153971,
            "unit": "ns",
            "range": "± 1660.8008157969257"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 122420.68595377605,
            "unit": "ns",
            "range": "± 1113.2395198688287"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 444689.8766276042,
            "unit": "ns",
            "range": "± 35070.52298689789"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 309558.54410807294,
            "unit": "ns",
            "range": "± 12015.057278923976"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 10646.91103108724,
            "unit": "ns",
            "range": "± 101.1420525650968"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 1679.7538013458252,
            "unit": "ns",
            "range": "± 6.830603303615523"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 737063.0296223959,
            "unit": "ns",
            "range": "± 5193.463878576246"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 7225.866607666016,
            "unit": "ns",
            "range": "± 78.92362244032344"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "564efa372cb1a5bf0ae2c1a8267c6b2a6abf5167",
          "message": "fix(parser): treat an empty angle-bracket address as malformed in lenient mode (#416)\n\n* fix(parser): treat an empty angle-bracket address as malformed in lenient mode\n\nMailAddress throws ArgumentException (not FormatException) for an empty\naddress, so Cc: -@=_< > escaped Parse's lenient path. Found by the\nscheduled fuzz run (seed 3mx1jzLAnQC1); refs #415.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* docs(changelog): fragment for the empty angle-bracket address fix\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-10T13:48:10-05:00",
          "tree_id": "48cd42785f732293ec7618ff58e314f0ff066368",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/564efa372cb1a5bf0ae2c1a8267c6b2a6abf5167"
        },
        "date": 1794336690657,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 1219.212547938029,
            "unit": "ns",
            "range": "± 9.595198760657611"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 3103.5520617167153,
            "unit": "ns",
            "range": "± 25.80688008521117"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 1230.5687376658123,
            "unit": "ns",
            "range": "± 19.317196835654574"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1964983.9114583333,
            "unit": "ns",
            "range": "± 21926.26606139682"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 3956.5900700887046,
            "unit": "ns",
            "range": "± 15.619979242030547"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 7533.527229309082,
            "unit": "ns",
            "range": "± 34.42644329386655"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 12387.118611653646,
            "unit": "ns",
            "range": "± 118.02373608189701"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 6982.954182942708,
            "unit": "ns",
            "range": "± 93.21646954542372"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 59461.108154296875,
            "unit": "ns",
            "range": "± 545.6293216221745"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 159581.2042643229,
            "unit": "ns",
            "range": "± 16106.189052479373"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 561056.3697916666,
            "unit": "ns",
            "range": "± 28121.221107668378"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 395488.2692057292,
            "unit": "ns",
            "range": "± 22861.400250865798"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 14132.055541992188,
            "unit": "ns",
            "range": "± 317.92821485656646"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 2291.291695912679,
            "unit": "ns",
            "range": "± 24.935589187014205"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 908659.5872395834,
            "unit": "ns",
            "range": "± 5277.285699580876"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 9480.104654947916,
            "unit": "ns",
            "range": "± 225.8440061212388"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9887b984cade2139e4b9fada51a51fe2fefd6f17",
          "message": "build(deps): bump the github-actions group across 1 directory with 5 updates (#420)\n\nBumps the github-actions group with 5 updates in the / directory:\n\n| Package | From | To |\n| --- | --- | --- |\n| [actions/setup-python](https://github.com/actions/setup-python) | `7.0.0` | `7.1.0` |\n| [github/codeql-action/upload-sarif](https://github.com/github/codeql-action) | `4.39.1` | `4.39.3` |\n| [actions/setup-dotnet](https://github.com/actions/setup-dotnet) | `6.0.0` | `6.1.0` |\n| [github/codeql-action/init](https://github.com/github/codeql-action) | `4.39.1` | `4.39.3` |\n| [github/codeql-action/analyze](https://github.com/github/codeql-action) | `4.39.1` | `4.39.3` |\n\n\n\nUpdates `actions/setup-python` from 7.0.0 to 7.1.0\n- [Release notes](https://github.com/actions/setup-python/releases)\n- [Commits](https://github.com/actions/setup-python/compare/v7...6d4fd22b20465ccc0f7354476588e8df7c9ca0e0)\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/a98b56852c35b8e3190ac28c8c2271da59106c68...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\nUpdates `github/codeql-action/init` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `github/codeql-action/analyze` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: actions/setup-python\n  dependency-version: 7.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T13:42:18-05:00",
          "tree_id": "7d3460da639fd55f3f5ca1538a0ed1241b49045c",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/9887b984cade2139e4b9fada51a51fe2fefd6f17"
        },
        "date": 1794509945702,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 1288.6149234771729,
            "unit": "ns",
            "range": "± 18.69704560349175"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 2953.8360481262207,
            "unit": "ns",
            "range": "± 29.466529814738383"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 1322.7357552846272,
            "unit": "ns",
            "range": "± 8.485444462465532"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1711039.5364583333,
            "unit": "ns",
            "range": "± 74354.82131139698"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 4348.627090454102,
            "unit": "ns",
            "range": "± 29.39316398427602"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 8153.229034423828,
            "unit": "ns",
            "range": "± 13.086991591629896"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 14190.349446614584,
            "unit": "ns",
            "range": "± 483.21374222576884"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 7719.173522949219,
            "unit": "ns",
            "range": "± 20.25258425470033"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 62410.50919596354,
            "unit": "ns",
            "range": "± 3685.7827762404445"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 168549.63818359375,
            "unit": "ns",
            "range": "± 11594.179985997189"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 604542.0045572916,
            "unit": "ns",
            "range": "± 13640.652352129115"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 413909.6028645833,
            "unit": "ns",
            "range": "± 14339.627129155157"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 15686.103881835938,
            "unit": "ns",
            "range": "± 831.4279382812686"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 2273.754670461019,
            "unit": "ns",
            "range": "± 2.6764497422710876"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 991722.4401041666,
            "unit": "ns",
            "range": "± 4821.97088091705"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 14138.963734944662,
            "unit": "ns",
            "range": "± 259.7442247865087"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc037bc5acf26d1965bedf4120c90592c49b6a1e",
          "message": "fix(builder): scope an S1133 suppression to the obsolete To(string, string) (#432)\n\n* fix(builder): scope an S1133 suppression to the obsolete To(string, string)\n\nTo(string, string) is [Obsolete] since the To-overload trap fix (#330):\ncallers get a compiler warning now and the member goes in the next major\nversion. Sonar S1133 ('deprecated code should be removed') flags it\n(code-scanning alert 426). Removing it in a minor release would break\ncallers with no warning period, so suppress S1133 on that one member\nwith the reason, rather than removing the API or suppressing the rule\nproject-wide.\n\nRefs #408\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* changelog: fragment for the scoped S1133 suppression on To(string, string)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(fuzz): pin the empty and white-space inputs of the TryParse property\n\nThe never-throw property only reached its catch (ArgumentException) branch\nwhen CsCheck happened to generate an empty string, so Tests.Fuzz line\ncoverage swung between 98.6% and 100% from run to run (run 43598099325\nmissed lines 259-262 and failed the 100% gate). The property body moves to\na helper that the fuzz Fact samples and a new Theory runs on \"\" and \" \",\nwhich reach the ArgumentException and FormatException branches every time.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T10:23:54-05:00",
          "tree_id": "537ab1e8c034caa5204d8bfd1aeb320cb2991b42",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/cc037bc5acf26d1965bedf4120c90592c49b6a1e"
        },
        "date": 1794670400426,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 893.3455338478088,
            "unit": "ns",
            "range": "± 2.2255962470852313"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 2475.5191186269126,
            "unit": "ns",
            "range": "± 6.7672297435801925"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 998.6925716400146,
            "unit": "ns",
            "range": "± 24.93342437258399"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1641506.1555989583,
            "unit": "ns",
            "range": "± 14941.520799079428"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 2994.94900004069,
            "unit": "ns",
            "range": "± 72.52021643803978"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 5838.211776733398,
            "unit": "ns",
            "range": "± 154.24914626125815"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 9193.992248535156,
            "unit": "ns",
            "range": "± 96.40851613021343"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 5621.300061543782,
            "unit": "ns",
            "range": "± 148.92477428895165"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 47586.196350097656,
            "unit": "ns",
            "range": "± 1224.1332963485156"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 122424.62377929688,
            "unit": "ns",
            "range": "± 8773.512231837509"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 449101.5465494792,
            "unit": "ns",
            "range": "± 25457.247941729776"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 312623.69547526044,
            "unit": "ns",
            "range": "± 11409.229586721442"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 10695.161295572916,
            "unit": "ns",
            "range": "± 213.9271421424588"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 1682.8994026184082,
            "unit": "ns",
            "range": "± 3.540853513954999"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 770020.1087239584,
            "unit": "ns",
            "range": "± 5212.025085104994"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 7613.255605061849,
            "unit": "ns",
            "range": "± 126.37341282969746"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5b22f8f9c02b5d9f0d01f5d23ba5666ca0d6e931",
          "message": "build: add net11.0 to the package and the test projects (#440)\n\n* build: add net11.0 to the package and the test projects\n\n.NET 11 is GA (2026-11-10). Append net11.0 after net10.0 in the library,\nTests.Unit and Tests.Integration TargetFrameworks, extend the net8+-only\nconditions (IsAotCompatible, the Roslyn doc-example test reference) to\nit, and move global.json to the 11.0 SDK (latestFeature), which net11.0\nneeds. Changelog fragment added; the version bump happens at release cut.\n\nRefs #422\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix: find SyncReadWriteAdapter in its .NET 11 namespace\n\n.NET 11 moved IReadWriteAdapter and SyncReadWriteAdapter from System.Net to\nSystem (dotnet/runtime release/11.0, Common/src/System/ReadWriteAdapter.cs),\nso GetType(\"System.Net.SyncReadWriteAdapter\") returned null and every MIME\nserialization threw on net11.0 (10 of 15 integration tests). Read the\nnamespace from SendAsync<TIOAdapter>'s IReadWriteAdapter constraint instead.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T17:04:52-05:00",
          "tree_id": "fa797292d1c181088a7e6dc820331992ad0e5b63",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/5b22f8f9c02b5d9f0d01f5d23ba5666ca0d6e931"
        },
        "date": 1794694106312,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 584.8718210856119,
            "unit": "ns",
            "range": "± 1.1445424808767968"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 1565.4939606984456,
            "unit": "ns",
            "range": "± 5.857635034349076"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 644.1476023991903,
            "unit": "ns",
            "range": "± 102.98576995428292"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1026674.4388020834,
            "unit": "ns",
            "range": "± 4098.976222361956"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 1966.9727160135906,
            "unit": "ns",
            "range": "± 9.414102844864932"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 3655.8595962524414,
            "unit": "ns",
            "range": "± 41.06823520509771"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 5962.735221862793,
            "unit": "ns",
            "range": "± 20.726976666117984"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 3553.171070098877,
            "unit": "ns",
            "range": "± 29.44082695982579"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 31984.335774739582,
            "unit": "ns",
            "range": "± 1396.0724784708334"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 80044.26871744792,
            "unit": "ns",
            "range": "± 8569.996942938953"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 284957.4407552083,
            "unit": "ns",
            "range": "± 8137.579122590951"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 219307.87272135416,
            "unit": "ns",
            "range": "± 7864.217096224405"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 7047.581878662109,
            "unit": "ns",
            "range": "± 20.662457375458484"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 1135.897720336914,
            "unit": "ns",
            "range": "± 5.402343728444563"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 490158.4983723958,
            "unit": "ns",
            "range": "± 2989.169326190884"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 4231.626792907715,
            "unit": "ns",
            "range": "± 11.033909605763629"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d7ef43ec90bd9f52c4f91f4499c32f49602fdc28",
          "message": "docs(mime): document that ToMimeString keeps MailWriter's unescaped quoted display names (#434)\n\n* docs(mime): document that ToMimeString keeps MailWriter's unescaped quoted display names\n\nToMimeString writes what SmtpClient would send (ADR-0002), and MailWriter\nquotes an ASCII display name without escaping a double quote or a\nbackslash inside it, so 'From: \"x\"y\" <x@example.com>' cannot be parsed\nback. Keep the SmtpClient-identical output and document the limitation in\nthe ToMimeString remarks and in ADR-0002's consequences, pointing at\nFormatMailAddress, which escapes both characters.\n\nCloses #366\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs: add changelog fragment for the ToMimeString display-name remarks\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T18:41:11-05:00",
          "tree_id": "be08137cc820542be64c1fe550feec25adf470cb",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/d7ef43ec90bd9f52c4f91f4499c32f49602fdc28"
        },
        "date": 1794699791356,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 585.8455034891764,
            "unit": "ns",
            "range": "± 3.0738800694896495"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 1665.36070505778,
            "unit": "ns",
            "range": "± 39.9027307629745"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 593.8803132375082,
            "unit": "ns",
            "range": "± 25.047256444669223"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1036103.962890625,
            "unit": "ns",
            "range": "± 5868.1613481646245"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 2037.8093096415203,
            "unit": "ns",
            "range": "± 60.14618784370097"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 3869.574666341146,
            "unit": "ns",
            "range": "± 97.9094191363554"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 6151.295572916667,
            "unit": "ns",
            "range": "± 62.2265834188496"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 3733.1897735595703,
            "unit": "ns",
            "range": "± 29.553830891809007"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 31068.46044921875,
            "unit": "ns",
            "range": "± 517.8763306647053"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 82432.4624633789,
            "unit": "ns",
            "range": "± 12383.605598855738"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 280952.46728515625,
            "unit": "ns",
            "range": "± 3928.848803926957"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 205652.43294270834,
            "unit": "ns",
            "range": "± 8649.891315116489"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 7706.495676676433,
            "unit": "ns",
            "range": "± 495.588585113819"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 1259.3417504628499,
            "unit": "ns",
            "range": "± 35.42967034163096"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 518241.4654947917,
            "unit": "ns",
            "range": "± 34732.8472652856"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 4513.443323771159,
            "unit": "ns",
            "range": "± 72.1392779438049"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1e8ba7945374c295e63db2ad8d8ad3ee29d4050e",
          "message": "fix(mime): undo SMTP dot-stuffing in ToMimeString on .NET Framework (#469)\n\n* fix(mime): undo SMTP dot-stuffing in ToMimeString on .NET Framework (#468)\n\n.NET Framework's only MailWriter constructor, MailWriter(Stream), always\ndot-stuffs, so a body line starting with \".\" came out with an extra \".\".\nWhen that constructor is used, ToMimeString now removes one leading \".\"\nfrom every CRLF line that starts with \"..\", in place in the MemoryStream\nbuffer, so the output matches .NET (MailWriter(Stream, false)).\n\nThe #466 test no longer needs its #if !NETFRAMEWORK guard.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* refactor(mime): compile the dot-stuffing undo only into .NET Framework-capable builds\n\nReview feedback on #469: the undo is only needed on .NET Framework, whose\nMailWriter has no encodeForTransport: false overload. RemoveDotStuffing and\nits call are now under #if NETFRAMEWORK || NETSTANDARD2_0, so the\nnetstandard2.1 and net8.0+ builds don't carry it. netstandard2.0 keeps it\nbecause it can run on .NET Framework; the runtime flag still decides there.\nThe helper's direct tests now run on the .NET Framework targets only.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(mime): test the netstandard2.0 build on .NET Framework and .NET (#468)\n\nNo test project loaded the netstandard2.0 build: NuGet asset selection gives\nTests.Unit net462 on net4x, netstandard2.1 on net5.0-net7.0 and net8.0+ on\nnet8.0+. That build carries the ToMimeString dot-stuffing undo and the\nsynchronous ParseFileAsync read, so nothing ran them there.\n\n- New tests/Wolfgang.Extensions.Mail.Tests.NetStandard20 (net462;net48;net8.0;net10.0)\n  references the library with SetTargetFramework=netstandard2.0 and links\n  Tests.Unit's ToMimeString, RemoveDotStuffing and build-identity tests, plus\n  ParseFileAsync tests for the netstandard2.0-only read.\n- LibraryBuildTargetFrameworkTests pins which library build each test TFM\n  loads (.NETFramework v4.6.2, .NETStandard v2.1, .NETCoreApp, .NETStandard v2.0).\n- MailMessageExtensions.UndoDotStuffing wraps the dotStuffed check so both\n  outcomes are measured by the coverage run of the netstandard2.0 build.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(mime): fix Stage 1 coverage and InspectCode for Tests.NetStandard20\n\nStage 1 (run 46533469856) failed \"Tests.NetStandard20 - Coverage: none\ncollected\": coverlet.collector builds its source-root mapping from\n@(AnnotatedProjects), which a SetTargetFramework reference never enters.\nIn the deterministic CI build no CoverletSourceRootsMapping file was\nwritten, so coverlet skipped every module (\"pdb without any local source\nfiles\"). A target now adds the forced reference to AnnotatedProjects with\nNearestTargetFramework=netstandard2.0 before ReferencedPathMaps runs.\n\nInspectCode failed with 4 \"Cannot resolve symbol RemoveDotStuffing /\nUndoDotStuffing\" errors: it ignores SetTargetFramework and resolves\nTests.NetStandard20's net8.0/net10.0 targets against the net8.0+ build,\nwhich has neither helper. The helper tests' guard is now NETFRAMEWORK only,\nso they run against the net462 build (Tests.Unit) and the netstandard2.0\nbuild (Tests.NetStandard20) on .NET Framework.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-30T19:12:34-05:00",
          "tree_id": "415f3ee9f86293e217dc8b7a2e5ed87b2ca04317",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/1e8ba7945374c295e63db2ad8d8ad3ee29d4050e"
        },
        "date": 1796084095406,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 876.5735467274984,
            "unit": "ns",
            "range": "± 9.850003119997735"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 2525.5862312316895,
            "unit": "ns",
            "range": "± 94.96699611800057"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 872.3698886235555,
            "unit": "ns",
            "range": "± 2.571066979376409"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1639219.859375,
            "unit": "ns",
            "range": "± 7443.508527030424"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 3038.710065205892,
            "unit": "ns",
            "range": "± 64.91082789661704"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 5758.562693277995,
            "unit": "ns",
            "range": "± 31.754015648748986"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 9557.668111165365,
            "unit": "ns",
            "range": "± 69.23237832269334"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 5555.3448003133135,
            "unit": "ns",
            "range": "± 43.891162183691954"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 46799.65512084961,
            "unit": "ns",
            "range": "± 1074.263422973746"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 127294.80200195312,
            "unit": "ns",
            "range": "± 9371.981619398091"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 418549.8561197917,
            "unit": "ns",
            "range": "± 21767.08210737661"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 305158.5716145833,
            "unit": "ns",
            "range": "± 4001.4899875896317"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 10785.562133789062,
            "unit": "ns",
            "range": "± 131.9612363997875"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 1676.0506560007732,
            "unit": "ns",
            "range": "± 20.723660032074346"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 717852.5143229166,
            "unit": "ns",
            "range": "± 9503.78770026097"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 6795.920979817708,
            "unit": "ns",
            "range": "± 1.7227978727437179"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df4884e094d56dc50e2e5212234f69d2154d366f",
          "message": "refactor(mime): keep ToMimeString's dot-stuffed flag only where it is read (#484)\n\nThe net8.0+ and netstandard2.1 builds never undo dot-stuffing, so the flag was\nan assigned-but-unused local there (InspectCode NotAccessedVariable,\nRedundantAssignment, S1854; alerts 487/488/492).\n\nCloses #473\nCloses #477\nCloses #478\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-04T14:04:38-05:00",
          "tree_id": "0d80daa0cdefe27951d12b8ae642f245593ca4e6",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/df4884e094d56dc50e2e5212234f69d2154d366f"
        },
        "date": 1796411256241,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 932.359925587972,
            "unit": "ns",
            "range": "± 7.1127324497183295"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 2552.342805226644,
            "unit": "ns",
            "range": "± 83.12259343807649"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 930.5661284128824,
            "unit": "ns",
            "range": "± 21.761516479594505"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1625649.7024739583,
            "unit": "ns",
            "range": "± 17101.899914669404"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 3242.064153035482,
            "unit": "ns",
            "range": "± 52.34820984544312"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 6215.097808837891,
            "unit": "ns",
            "range": "± 106.01576355840842"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 10552.185862223307,
            "unit": "ns",
            "range": "± 616.6914022900376"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 5991.246131896973,
            "unit": "ns",
            "range": "± 24.146502822704033"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 48724.42127482096,
            "unit": "ns",
            "range": "± 248.63359948767385"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 123436.60880533855,
            "unit": "ns",
            "range": "± 9641.211186418039"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 430657.6627604167,
            "unit": "ns",
            "range": "± 5907.395115400515"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 304094.4265136719,
            "unit": "ns",
            "range": "± 6231.1265647822665"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 11776.698537190756,
            "unit": "ns",
            "range": "± 282.84595972802435"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 1743.666726430257,
            "unit": "ns",
            "range": "± 1.389023150105163"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 772781.5345052084,
            "unit": "ns",
            "range": "± 8981.866062273806"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 7851.403966267903,
            "unit": "ns",
            "range": "± 72.32361792184466"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "266c4f9999f8edfe9ce0cb6aecf092f8f6a9b39f",
          "message": "test(mutation): remove or annotate the 50 equivalent mutants left in #280 (#488)\n\nBehaviour-neutral simplifications remove the mutants that cannot be observed\n(MailAddress display-name ternaries, -1 sentinels, a redundant bounds check\nbefore char.IsSurrogatePair, const exception messages); the rest carry\nStryker disable once comments with the reason. Local Stryker on net10.0:\n50 -> 0 survived, 94.34 % -> 99.65 %.\n\nRefs #280\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-04T14:40:04-05:00",
          "tree_id": "41d8ea6aa8a6b939943a66ceabc1b6380b22cda1",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/266c4f9999f8edfe9ce0cb6aecf092f8f6a9b39f"
        },
        "date": 1796413355786,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 1142.2371342976887,
            "unit": "ns",
            "range": "± 2.653797099014142"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 2845.486841837565,
            "unit": "ns",
            "range": "± 7.992487426896921"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 1166.4083913167317,
            "unit": "ns",
            "range": "± 38.077770769107836"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1805456.099609375,
            "unit": "ns",
            "range": "± 151331.614435159"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 3809.27663675944,
            "unit": "ns",
            "range": "± 16.111709015611094"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 7412.274627685547,
            "unit": "ns",
            "range": "± 116.79617342319175"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 12394.291788736979,
            "unit": "ns",
            "range": "± 147.99732713369318"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 7198.849527994792,
            "unit": "ns",
            "range": "± 15.71094123055886"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 65086.08642578125,
            "unit": "ns",
            "range": "± 1574.1865848771586"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 153695.9326171875,
            "unit": "ns",
            "range": "± 1572.3271005197064"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 504076.5501302083,
            "unit": "ns",
            "range": "± 12169.123136427997"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 373606.6803385417,
            "unit": "ns",
            "range": "± 1727.4649961889872"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 14392.907979329428,
            "unit": "ns",
            "range": "± 460.7236888240098"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 1970.939432779948,
            "unit": "ns",
            "range": "± 5.734166159075247"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 775661.8782552084,
            "unit": "ns",
            "range": "± 4591.689753167372"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 13120.88828531901,
            "unit": "ns",
            "range": "± 399.62068992292757"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0fe94b069aae0e1e57f2ff53fefc7e33330d7469",
          "message": "Release v0.4.0 — To(MailAddress), net11.0 and EmlParser fixes (#490)\n\n* release: v0.4.0\n\nBump Wolfgang.Extensions.Mail 0.3.1 -> 0.4.0. Minor bump under the 0.x\nrelease policy (every 0.x release is a minor bump); the cycle also adds\npublic API (MailMessageBuilder.To(MailAddress), net11.0 target) and\nobsoletes To(string, string). Folds PublicAPI.Unshipped into Shipped and\nassembles the 24 changelog fragments into CHANGELOG.md.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks with the no-changelog label\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T12:40:23-05:00",
          "tree_id": "015bf11737ab027554ec5da2a2971e7fc90414e1",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/0fe94b069aae0e1e57f2ff53fefc7e33330d7469"
        },
        "date": 1796665385382,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 891.9159078598022,
            "unit": "ns",
            "range": "± 5.131093543594654"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 2556.1237513224282,
            "unit": "ns",
            "range": "± 75.4775301985329"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 923.4801588058472,
            "unit": "ns",
            "range": "± 3.6871956433608544"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1665747.6002604167,
            "unit": "ns",
            "range": "± 6815.552440484195"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 3293.6995073954263,
            "unit": "ns",
            "range": "± 10.42149994801449"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 6259.6461842854815,
            "unit": "ns",
            "range": "± 101.25756134911093"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 10077.498677571615,
            "unit": "ns",
            "range": "± 100.91471666523482"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 5960.973843892415,
            "unit": "ns",
            "range": "± 22.847563659739542"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 47126.336558024086,
            "unit": "ns",
            "range": "± 1794.5866483313732"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 124296.86381022136,
            "unit": "ns",
            "range": "± 4693.447632706339"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 433074.3177083333,
            "unit": "ns",
            "range": "± 12932.642205849392"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 304349.73063151044,
            "unit": "ns",
            "range": "± 2244.6341666942617"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 11879.578959147135,
            "unit": "ns",
            "range": "± 339.83572094607877"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 1732.1807772318523,
            "unit": "ns",
            "range": "± 6.232561885628184"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 766189.6920572916,
            "unit": "ns",
            "range": "± 14762.60588199747"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 7425.209945678711,
            "unit": "ns",
            "range": "± 155.8411368369507"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93e935a10dc69b1aebed39a5e9bed6c0a9d732b2",
          "message": "chore(pack): advance PackageValidation baseline to 0.4.0 (#492)\n\nThe release is on nuget.org, so the next release validates its API surface\nagainst what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T22:24:36-05:00",
          "tree_id": "df28318c61961b79294b7cf309ba117470000a58",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/93e935a10dc69b1aebed39a5e9bed6c0a9d732b2"
        },
        "date": 1796700421599,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 1202.5629564921062,
            "unit": "ns",
            "range": "± 7.216095044071342"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 3037.4218839009604,
            "unit": "ns",
            "range": "± 13.174497787867699"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 1205.1373564402263,
            "unit": "ns",
            "range": "± 17.951897478123776"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 1948041.46484375,
            "unit": "ns",
            "range": "± 16613.703267202993"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 3933.0330225626626,
            "unit": "ns",
            "range": "± 12.058620122232407"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 7306.4875564575195,
            "unit": "ns",
            "range": "± 71.62849313034884"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 12284.885884602865,
            "unit": "ns",
            "range": "± 447.83122455413854"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 7157.828152974446,
            "unit": "ns",
            "range": "± 89.42642944353688"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 63386.41239420573,
            "unit": "ns",
            "range": "± 2759.5058004493867"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 169506.1486002604,
            "unit": "ns",
            "range": "± 3134.3066040553786"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 547766.8873697916,
            "unit": "ns",
            "range": "± 42309.78513813286"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 399126.3330078125,
            "unit": "ns",
            "range": "± 10959.614695789696"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 14838.762715657553,
            "unit": "ns",
            "range": "± 252.51619328749135"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 2120.4893493652344,
            "unit": "ns",
            "range": "± 20.543352022584752"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 938915.765625,
            "unit": "ns",
            "range": "± 36634.774964015785"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 9254.967814127604,
            "unit": "ns",
            "range": "± 101.4287322346418"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c48c7950862516da286c9dff0f473c57e3e242d",
          "message": "Bump Meziantou.Analyzer and 3 others (#567)\n\nBumps Meziantou.Analyzer from 3.0.346 to 3.0.362\nBumps Microsoft.CodeAnalysis.CSharp to 5.13.0\nBumps nuget-license from 4.0.19 to 4.0.21\nBumps Roslynator.Analyzers from 5.0.1 to 5.1.0\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.362\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp\n  dependency-version: 5.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp\n  dependency-version: 5.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: nuget-license\n  dependency-version: 4.0.21\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Roslynator.Analyzers\n  dependency-version: 5.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-24T20:46:48-05:00",
          "tree_id": "b6fc1f88ed473796accef34d464c04700f04beeb",
          "url": "https://github.com/Chris-Wolfgang/System.Mail-Extensions/commit/5c48c7950862516da286c9dff0f473c57e3e242d"
        },
        "date": 1798163442191,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1024)",
            "value": 1127.9168033599854,
            "unit": "ns",
            "range": "± 18.22260706347612"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1024)",
            "value": 3089.9882939656577,
            "unit": "ns",
            "range": "± 17.823771858872483"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBytes(PayloadSizeBytes: 1048576)",
            "value": 1079.4679978688557,
            "unit": "ns",
            "range": "± 5.769497154498331"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.AttachmentFactoryBenchmarks.FromBase64(PayloadSizeBytes: 1048576)",
            "value": 2068317.5638020833,
            "unit": "ns",
            "range": "± 13878.415469695496"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 1000)",
            "value": 3641.255963643392,
            "unit": "ns",
            "range": "± 57.48763291495551"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 1000)",
            "value": 6772.621154785156,
            "unit": "ns",
            "range": "± 176.70966782542598"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 1000)",
            "value": 11326.039388020834,
            "unit": "ns",
            "range": "± 36.29923466047774"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 1000)",
            "value": 6582.320905049642,
            "unit": "ns",
            "range": "± 81.40275855948488"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParsePlainText(PayloadSizeBytes: 100000)",
            "value": 60206.385009765625,
            "unit": "ns",
            "range": "± 802.9048699894574"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseMultipartAlternative(PayloadSizeBytes: 100000)",
            "value": 156728.6062825521,
            "unit": "ns",
            "range": "± 10873.607428787242"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseWithBase64Attachment(PayloadSizeBytes: 100000)",
            "value": 518241.9853515625,
            "unit": "ns",
            "range": "± 790.1216437695927"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.EmlParserBenchmarks.ParseQuotedPrintable(PayloadSizeBytes: 100000)",
            "value": 398819.3011067708,
            "unit": "ns",
            "range": "± 2051.869409470539"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 0)",
            "value": 13363.816141764322,
            "unit": "ns",
            "range": "± 81.0586537960797"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 0)",
            "value": 2078.7572161356607,
            "unit": "ns",
            "range": "± 15.114777732299588"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.ToMimeString(AttachmentSizeKb: 64)",
            "value": 925766.3580729166,
            "unit": "ns",
            "range": "± 12034.487886541101"
          },
          {
            "name": "Wolfgang.Extensions.Mail.Benchmarks.MimeSerializationBenchmarks.Clone(AttachmentSizeKb: 64)",
            "value": 8528.501856486002,
            "unit": "ns",
            "range": "± 104.1046644819408"
          }
        ]
      }
    ]
  }
}