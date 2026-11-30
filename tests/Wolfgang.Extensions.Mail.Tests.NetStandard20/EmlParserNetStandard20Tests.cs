using System;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Xunit;
using Assert = Xunit.Assert;
#pragma warning disable CA1707

namespace Wolfgang.Extensions.Mail.Tests.NetStandard20;

/// <summary>
/// EmlParser paths compiled only into the netstandard2.0 (and net462) build: the synchronous
/// file read behind <see cref="EmlParser.ParseFileAsync(string, System.Threading.CancellationToken)"/>
/// and the address add without the NotNullWhen annotation. Tests.Unit covers the other builds.
/// </summary>
public class EmlParserNetStandard20Tests
{
    private const string Eml =
        "From: sender@example.com\r\n" +
        "To: Recipient <to@example.com>\r\n" +
        "Subject: NetStandard20 file\r\n" +
        "\r\n" +
        "Body\r\n";



    [Fact]
    public async Task ParseFileAsync_when_file_is_valid_parses_subject_and_recipients()
    {
        var filePath = await WriteTempFileAsync(Eml);

        try
        {
            using var msg = await EmlParser.ParseFileAsync(filePath);

            Assert.Equal("NetStandard20 file", msg.Subject);
            Assert.Equal("to@example.com", msg.To.Single().Address);
        }
        finally
        {
            File.Delete(filePath);
        }
    }



    [Fact]
    public async Task ParseFileAsync_when_options_are_given_parses_subject_and_recipients()
    {
        var filePath = await WriteTempFileAsync(Eml);

        try
        {
            using var msg = await EmlParser.ParseFileAsync(filePath, new EmlParserOptions());

            Assert.Equal("NetStandard20 file", msg.Subject);
            Assert.Equal("to@example.com", msg.To.Single().Address);
        }
        finally
        {
            File.Delete(filePath);
        }
    }



    private static async Task<string> WriteTempFileAsync(string content)
    {
        var filePath = Path.Combine(Path.GetTempPath(), $"ns20_{Guid.NewGuid():N}.eml");
        var bytes = Encoding.UTF8.GetBytes(content);

        using (var stream = new FileStream(filePath, FileMode.CreateNew, FileAccess.Write, FileShare.None, 4096, useAsync: true))
        {
            await stream.WriteAsync(bytes, 0, bytes.Length);
        }

        return filePath;
    }
}
