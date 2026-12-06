#if NETFRAMEWORK
using System.Text;
using Xunit;
using Assert = Xunit.Assert;
#pragma warning disable CA1707

namespace Wolfgang.Extensions.Mail.Tests.Unit;

// RemoveDotStuffing exists only in the library builds that can run on .NET Framework (net462 and
// netstandard2.0), where MailWriter always dot-stuffs. These tests call it directly on the .NET
// Framework targets: in Tests.Unit against the net462 build, in Tests.NetStandard20 against the
// netstandard2.0 build. Not on Tests.NetStandard20's .NET targets: ReSharper InspectCode ignores
// SetTargetFramework and resolves those against the net8.0+ build, which has no RemoveDotStuffing.
public class MailMessageExtensions_RemoveDotStuffing_Tests
{
    [Theory]
    [InlineData("first\r\n..second", "first\r\n.second")]
    [InlineData("first\r\n...second", "first\r\n..second")]
    [InlineData("first\r\n..\r\nlast", "first\r\n.\r\nlast")]
    [InlineData("..first\r\nsecond", ".first\r\nsecond")]
    [InlineData("a\r\n..b\r\n..c\r\n", "a\r\n.b\r\n.c\r\n")]
    public void RemoveDotStuffing_when_a_line_starts_with_two_dots_removes_one(string input, string expected)
    {
        Assert.Equal(expected, Apply(input));
    }



    [Theory]
    [InlineData("")]
    [InlineData("first\r\nsecond\r\n")]
    [InlineData("first\r\n.second")]
    [InlineData("first\r\n.\r\nlast")]
    [InlineData("first\r\n.")]
    [InlineData("first..second")]
    [InlineData("first\n..second")]
    [InlineData("first\r..second")]
    public void RemoveDotStuffing_when_no_line_starts_with_two_dots_leaves_data_unchanged(string input)
    {
        Assert.Equal(input, Apply(input));
    }



    [Fact]
    public void RemoveDotStuffing_when_length_is_less_than_buffer_ignores_trailing_bytes()
    {
        var buffer = Encoding.ASCII.GetBytes("a\r\n..b\r\n..c");

        var length = MailMessageExtensions.RemoveDotStuffing(buffer, 6);

        Assert.Equal
        (
            "a\r\n.b",
            Encoding.ASCII.GetString(buffer, 0, length)
        );
    }



    [Fact]
    public void UndoDotStuffing_when_dotStuffed_is_true_removes_the_stuffing()
    {
        var buffer = Encoding.ASCII.GetBytes("a\r\n..b");

        var length = MailMessageExtensions.UndoDotStuffing(buffer, buffer.Length, dotStuffed: true);

        Assert.Equal
        (
            "a\r\n.b",
            Encoding.ASCII.GetString(buffer, 0, length)
        );
    }



    [Fact]
    public void UndoDotStuffing_when_dotStuffed_is_false_leaves_data_unchanged()
    {
        var buffer = Encoding.ASCII.GetBytes("a\r\n..b");

        var length = MailMessageExtensions.UndoDotStuffing(buffer, buffer.Length, dotStuffed: false);

        Assert.Equal
        (
            "a\r\n..b",
            Encoding.ASCII.GetString(buffer, 0, length)
        );
    }



    private static string Apply(string input)
    {
        var buffer = Encoding.ASCII.GetBytes(input);
        var length = MailMessageExtensions.RemoveDotStuffing(buffer, buffer.Length);

        return Encoding.ASCII.GetString(buffer, 0, length);
    }
}
#endif
