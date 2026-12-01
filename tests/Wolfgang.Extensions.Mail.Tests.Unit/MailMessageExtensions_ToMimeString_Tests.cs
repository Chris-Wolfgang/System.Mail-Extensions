using System;
using System.IO;
using System.Net.Mail;
using Xunit;
using Assert = Xunit.Assert;
// ReSharper disable InvokeAsExtensionMember
#pragma warning disable CA1707
#pragma warning disable MA0074 // xUnit Assert.Contains triggers this for string overloads

namespace Wolfgang.Extensions.Mail.Tests.Unit;

public class MailMessageExtensions_ToMimeString_Tests
{
    // ---------- Null guards ----------

    [Fact]
    public void ToMimeString_when_source_is_null_throws_ArgumentNullException()
    {
        var ex = Assert.Throws<ArgumentNullException>
        (
            () => MailMessageExtensions.ToMimeString(null!)
        );
        Assert.Equal("source", ex.ParamName);
    }



    [Fact]
    public void ToMimeString_when_From_is_null_throws_InvalidOperationException()
    {
        using var msg = new MailMessage();
        msg.To.Add("to@example.com");

        Assert.Throws<InvalidOperationException>
        (
            () => msg.ToMimeString()
        );
    }



    // ---------- Basic output ----------

    [Fact]
    public void ToMimeString_when_simple_text_message_returns_non_empty_string()
    {
        using var msg = new MailMessage("from@example.com", "to@example.com");
        msg.Subject = "Test Subject";
        msg.Body = "Hello, World!";

        var mime = msg.ToMimeString();

        Assert.False(string.IsNullOrWhiteSpace(mime));
    }



    [Fact]
    public void ToMimeString_output_contains_From_header()
    {
        using var msg = new MailMessage("from@example.com", "to@example.com");
        msg.Subject = "Test";
        msg.Body = "Body";

        var mime = msg.ToMimeString();

        Assert.Contains("From: from@example.com\r\n", mime);
    }



    [Fact]
    public void ToMimeString_output_contains_To_header()
    {
        using var msg = new MailMessage("from@example.com", "to@example.com");
        msg.Subject = "Test";
        msg.Body = "Body";

        var mime = msg.ToMimeString();

        Assert.Contains("To: to@example.com\r\n", mime);
    }



    [Fact]
    public void ToMimeString_output_contains_Subject_header()
    {
        using var msg = new MailMessage("from@example.com", "to@example.com");
        msg.Subject = "My Test Subject";
        msg.Body = "Body";

        var mime = msg.ToMimeString();

        Assert.Contains("Subject: My Test Subject\r\n", mime);
    }



    [Fact]
    public void ToMimeString_output_contains_MIME_Version_header()
    {
        using var msg = new MailMessage("from@example.com", "to@example.com");
        msg.Subject = "Test";
        msg.Body = "Body";

        var mime = msg.ToMimeString();

        Assert.Contains("MIME-Version: 1.0", mime);
    }



    // ---------- HTML ----------

    [Fact]
    public void ToMimeString_when_html_message_contains_Content_Type_text_html()
    {
        using var msg = new MailMessage("from@example.com", "to@example.com");
        msg.Subject = "HTML Test";
        msg.Body = "<h1>Hello</h1>";
        msg.IsBodyHtml = true;

        var mime = msg.ToMimeString();

        Assert.Contains("text/html", mime);
    }



    // ---------- Attachments ----------

    [Fact]
    public void ToMimeString_when_message_has_attachments_returns_multipart_mime()
    {
        using var msg = new MailMessage("from@example.com", "to@example.com");
        msg.Subject = "With Attachment";
        msg.Body = "See attached";
        msg.Attachments.Add(new Attachment(new MemoryStream(new byte[] { 1, 2, 3 }), "test.bin"));

        var mime = msg.ToMimeString();

        Assert.Contains("multipart", mime.ToLowerInvariant());
    }



    // ---------- CC / BCC ----------

    [Fact]
    public void ToMimeString_when_message_has_CC_includes_header()
    {
        using var msg = new MailMessage("from@example.com", "to@example.com");
        msg.CC.Add("cc@example.com");
        msg.Subject = "Test";
        msg.Body = "Body";

        var mime = msg.ToMimeString();

        Assert.Contains("Cc: cc@example.com\r\n", mime);
    }



    // ---------- Not SMTP-encoded for transport ----------

    // Runs on every target framework. On .NET Framework the only MailWriter constructor is
    // MailWriter(Stream), which always dot-stuffs; ToMimeString undoes that so the output matches .NET.
    [Fact]
    public void ToMimeString_when_a_body_line_starts_with_a_dot_does_not_dot_stuff_it()
    {
        // The MailWriter is created with encodeForTransport: false. With true it would apply
        // SMTP dot-stuffing (RFC 5321 4.5.2) and write a leading "." as "..", which is wire
        // framing, not EML content.
        using var msg = new MailMessage("from@example.com", "to@example.com");
        msg.Subject = "Dots";
        msg.Body = "first line\r\n.second line";
        msg.BodyTransferEncoding = System.Net.Mime.TransferEncoding.SevenBit;

        var mime = msg.ToMimeString();

        Assert.Contains("\r\n.second line", mime);
        Assert.DoesNotContain("..second line", mime);
    }



    [Fact]
    public void ToMimeString_when_a_body_line_starts_with_two_dots_keeps_exactly_two_dots()
    {
        using var msg = new MailMessage("from@example.com", "to@example.com");
        msg.Subject = "Dots";
        msg.Body = "first line\r\n..second line";
        msg.BodyTransferEncoding = System.Net.Mime.TransferEncoding.SevenBit;

        var mime = msg.ToMimeString();

        Assert.Contains("\r\n..second line", mime);
        Assert.DoesNotContain("...second line", mime);
    }



    [Fact]
    public void ToMimeString_when_a_body_line_is_a_lone_dot_keeps_a_single_dot()
    {
        using var msg = new MailMessage("from@example.com", "to@example.com");
        msg.Subject = "Dots";
        msg.Body = "first line\r\n.\r\nlast line";
        msg.BodyTransferEncoding = System.Net.Mime.TransferEncoding.SevenBit;

        var mime = msg.ToMimeString();

        Assert.Contains("first line\r\n.\r\nlast line", mime);
        Assert.DoesNotContain("\r\n..\r\n", mime);
    }



    [Fact]
    public void ToMimeString_when_message_has_attachment_and_alternate_view_does_not_dot_stuff_any_part()
    {
        using var msg = new MailMessage("from@example.com", "to@example.com");
        msg.Subject = "Dots";
        msg.Body = ".body line";
        msg.BodyTransferEncoding = System.Net.Mime.TransferEncoding.SevenBit;

        var view = AlternateView.CreateAlternateViewFromString
        (
            "<p>html</p>\r\n.view line",
            null,
            "text/html"
        );
        view.TransferEncoding = System.Net.Mime.TransferEncoding.SevenBit;
        msg.AlternateViews.Add(view);

        var attachment = Attachment.CreateAttachmentFromString
        (
            "first\r\n.attachment line",
            "notes.txt"
        );
        attachment.TransferEncoding = System.Net.Mime.TransferEncoding.SevenBit;
        msg.Attachments.Add(attachment);

        var mime = msg.ToMimeString();

        Assert.Contains("\r\n.body line", mime);
        Assert.Contains("\r\n.view line", mime);
        Assert.Contains("\r\n.attachment line", mime);
        Assert.DoesNotContain("\r\n..", mime);
    }
}
