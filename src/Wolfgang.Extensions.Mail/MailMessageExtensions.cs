using System;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.IO;
using System.Net.Mail;
using System.Net.Mime;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Wolfgang.Extensions.Mail.Validation;

namespace Wolfgang.Extensions.Mail;


/// <summary>
/// A collection of extension methods for the <see cref="MailMessage"/> class.
/// </summary>
public static class MailMessageExtensions
{

    // ==========================================================================
    // Validate
    // ==========================================================================

    /// <summary>
    /// Validates the <see cref="MailMessage"/> and returns a <see cref="ValidationResult"/>
    /// containing any errors or warnings found. This method is pure and does not modify the message.
    /// </summary>
    /// <param name="source">The <see cref="MailMessage"/> to validate.</param>
    /// <returns>A <see cref="ValidationResult"/> indicating whether the message is valid.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="source"/> is null.</exception>
    /// <example>
    /// <code>
    /// using var message = new MailMessage();
    /// var result = message.Validate();
    /// if (!result.IsValid)
    /// {
    ///     foreach (var error in result.Errors)
    ///         Console.WriteLine(error);
    /// }
    /// </code>
    /// </example>
    public static ValidationResult Validate
    (
        this MailMessage source
    )
    {
        return Validate(source, options: null);
    }



    /// <summary>
    /// Validates the <see cref="MailMessage"/> using the specified options and returns a
    /// <see cref="ValidationResult"/> containing any errors or warnings found.
    /// This method is pure and does not modify the message.
    /// </summary>
    /// <param name="source">The <see cref="MailMessage"/> to validate.</param>
    /// <param name="options">Optional validation configuration. Pass <c>null</c> for default behavior.</param>
    /// <returns>A <see cref="ValidationResult"/> indicating whether the message is valid.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="source"/> is null.</exception>
    public static ValidationResult Validate
    (
        this MailMessage source,
        ValidationOptions? options
    )
    {
        if (source == null)
        {
            throw new ArgumentNullException(nameof(source));
        }

        var issues = new List<ValidationIssue>();

        ValidateFrom(source, issues);
        ValidateRecipients(source, issues);
        ValidateSubject(source, options, issues);
        ValidateBody(source, options, issues);

        if (options != null
            && (options.MaxAttachmentSizeBytes != null || options.MaxTotalAttachmentSizeBytes != null))
        {
            ValidateAttachmentSizes(source, options, issues);
        }

        return new ValidationResult(issues);
    }



    // ==========================================================================
    // Clone
    // ==========================================================================

    /// <summary>
    /// Creates a deep copy of the <see cref="MailMessage"/>. All properties, address collections,
    /// attachments, alternate views, and linked resources are independently copied.
    /// The returned message can be modified and disposed independently of the original.
    /// </summary>
    /// <remarks>
    /// Attachment, alternate-view and linked-resource streams are copied into new
    /// <see cref="System.IO.MemoryStream"/>s. A seekable source stream is read from position 0 and
    /// its position is restored. A <b>non-seekable</b> source stream is read to its end and cannot
    /// be rewound, so after <c>Clone()</c> the original attachment has no content left to send or
    /// serialize; clone before the original is used, or use seekable streams.
    /// </remarks>
    /// <param name="source">The <see cref="MailMessage"/> to clone.</param>
    /// <returns>A new <see cref="MailMessage"/> that is an independent deep copy of <paramref name="source"/>.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="source"/> is null.</exception>
    /// <example>
    /// <code>
    /// using var original = new MailMessage("from@example.com", "to@example.com");
    /// original.Subject = "Hello";
    /// using var clone = original.Clone();
    /// clone.To.Add("extra@example.com");
    /// // original.To is unchanged
    /// </code>
    /// </example>
    public static MailMessage Clone
    (
        this MailMessage source
    )
    {
        if (source == null)
        {
            throw new ArgumentNullException(nameof(source));
        }

        var clone = new MailMessage();

        CopyScalarProperties(source, clone);
        CopyAddresses(source, clone);
        CopyHeaders(source, clone);
        CopyAttachments(source, clone);
        CopyAlternateViews(source, clone);

        return clone;
    }



    // ==========================================================================
    // ToMimeString
    // ==========================================================================

    /// <summary>
    /// Serializes the <see cref="MailMessage"/> to a raw MIME/EML format string.
    /// The output conforms to RFC 2822 and can be saved as a <c>.eml</c> file.
    /// </summary>
    /// <remarks>
    /// The output is the message only: Bcc recipients are not written, and neither is the SMTP
    /// pickup-directory envelope (<c>X-Sender</c> / <c>X-Receiver</c>). Non-ASCII header values are
    /// RFC 2047-encoded. Lines are not SMTP dot-stuffed on any target framework: a line that starts
    /// with <c>.</c> is written as is.
    /// <para>
    /// The text is what <see cref="System.Net.Mail.SmtpClient"/> would send for the same message,
    /// quirks included. One of them: an ASCII display name is written inside quotes without escaping a
    /// double quote (<c>"</c>) or backslash (<c>\</c>) in it. <c>new MailAddress("x@example.com", "x\"y")</c>
    /// becomes <c>"x"y" &lt;x@example.com&gt;</c>, which RFC 5322 readers, <see cref="EmlParser"/>
    /// included, reject as malformed. An unescaped backslash is read by strict RFC 5322 readers as an
    /// escape and dropped (<see cref="EmlParser"/> keeps it). Keep those characters out of display
    /// names, or format the address with
    /// <see cref="MailAddressCollectionExtensions.FormatMailAddress"/>, which escapes them.
    /// </para>
    /// </remarks>
    /// <param name="source">The <see cref="MailMessage"/> to serialize.</param>
    /// <returns>A string containing the complete MIME representation of the message.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="source"/> is null.</exception>
    /// <exception cref="InvalidOperationException">
    /// The <see cref="MailMessage.From"/> property is not set, or the runtime does not support
    /// the internal MIME serialization API.
    /// </exception>
    /// <example>
    /// <code>
    /// using var message = new MailMessage("from@example.com", "to@example.com");
    /// message.Subject = "Test";
    /// message.Body = "Hello, World!";
    /// string eml = message.ToMimeString();
    /// </code>
    /// </example>
#if NET5_0_OR_GREATER
    [RequiresUnreferencedCode("ToMimeString uses reflection to reach the internal System.Net.Mail.MailWriter type and MailMessage.Send; the trimmer may remove those members.")]
#endif
#if NET7_0_OR_GREATER
    [RequiresDynamicCode("ToMimeString relies on reflection-based method invocation that Native AOT cannot compile ahead of time.")]
#endif
    public static string ToMimeString
    (
        this MailMessage source
    )
    {
        if (source == null)
        {
            throw new ArgumentNullException(nameof(source));
        }

        if (source.From == null)
        {
            throw new InvalidOperationException
            (
                "The From property must be set before serializing to MIME format."
            );
        }

        using var stream = new MemoryStream();

        // MailWriter closes the stream it writes to. The wrapper absorbs that
        // close so the MemoryStream stays readable, letting GetBuffer avoid
        // the full extra copy ToArray would make. The buffer never escapes
        // this method.
        // The dot-stuffing flag is only read by the builds that carry the undo below; the
        // other builds discard it, so they have no unused local.
#if NETFRAMEWORK || NETSTANDARD2_0
        bool dotStuffed;
#endif
        using (var wrapper = new NonClosingStreamWrapper(stream))
        {
#if NETFRAMEWORK || NETSTANDARD2_0
            dotStuffed = SerializeToMimeStream(source, wrapper);
#else
            _ = SerializeToMimeStream(source, wrapper);
#endif
        }

        var buffer = stream.GetBuffer();
        var length = (int)stream.Length;
#if NETFRAMEWORK || NETSTANDARD2_0
        // Only .NET Framework's MailWriter dot-stuffs (it has no encodeForTransport: false
        // overload), so only the builds that can run there carry the undo. The netstandard2.0
        // build can also run on .NET, so the runtime flag still decides.
        length = UndoDotStuffing(buffer, length, dotStuffed);
#endif

        return Encoding.UTF8.GetString(buffer, 0, length);
    }



    // ==========================================================================
    // Validate helpers
    // ==========================================================================

    private static void ValidateFrom
    (
        MailMessage source,
        List<ValidationIssue> issues
    )
    {
        if (source.From == null)
        {
            issues.Add
            (
                new ValidationIssue(ValidationSeverity.Error, "From address is required.", "From")
            );
        }
    }



    private static void ValidateRecipients
    (
        MailMessage source,
        List<ValidationIssue> issues
    )
    {
        if (source.To.Count == 0 && source.CC.Count == 0 && source.Bcc.Count == 0)
        {
            issues.Add
            (
                new ValidationIssue(ValidationSeverity.Error, "At least one recipient (To, CC, or BCC) is required.", "To")
            );
        }
    }



    private static void ValidateSubject
    (
        MailMessage source,
        ValidationOptions? options,
        List<ValidationIssue> issues
    )
    {
        if (string.IsNullOrWhiteSpace(source.Subject))
        {
            var severity = options?.RequireSubject == true
                ? ValidationSeverity.Error
                : ValidationSeverity.Warning;

            issues.Add
            (
                new ValidationIssue(severity, "Subject is empty or missing.", "Subject")
            );
        }
    }



    private static void ValidateBody
    (
        MailMessage source,
        ValidationOptions? options,
        List<ValidationIssue> issues
    )
    {
        if (string.IsNullOrWhiteSpace(source.Body) && source.AlternateViews.Count == 0)
        {
            var severity = options?.RequireBody == true
                ? ValidationSeverity.Error
                : ValidationSeverity.Warning;

            issues.Add
            (
                new ValidationIssue(severity, "Body is empty and no alternate views are defined.", "Body")
            );
        }
    }



    private static void ValidateAttachmentSizes
    (
        MailMessage source,
        ValidationOptions options,
        List<ValidationIssue> issues
    )
    {
        long totalSize = 0;

        foreach (var attachment in source.Attachments)
        {
            if (attachment.ContentStream.CanSeek)
            {
                var size = attachment.ContentStream.Length;
                totalSize += size;

                if (options.MaxAttachmentSizeBytes != null && size > options.MaxAttachmentSizeBytes.Value)
                {
                    issues.Add
                    (
                        new ValidationIssue
                        (
                            ValidationSeverity.Warning,
                            $"Attachment '{attachment.Name}' ({size:N0} bytes) exceeds the maximum allowed size of {options.MaxAttachmentSizeBytes.Value:N0} bytes.",
                            "Attachments"
                        )
                    );
                }
            }
        }

        if (options.MaxTotalAttachmentSizeBytes != null && totalSize > options.MaxTotalAttachmentSizeBytes.Value)
        {
            issues.Add
            (
                new ValidationIssue
                (
                    ValidationSeverity.Warning,
                    $"Total attachment size ({totalSize:N0} bytes) exceeds the maximum allowed total of {options.MaxTotalAttachmentSizeBytes.Value:N0} bytes.",
                    "Attachments"
                )
            );
        }
    }



    // ==========================================================================
    // Clone helpers
    // ==========================================================================

    private static void CopyScalarProperties
    (
        MailMessage source,
        MailMessage clone
    )
    {
        clone.Subject = source.Subject;
        clone.Body = source.Body;
        clone.IsBodyHtml = source.IsBodyHtml;
        clone.Priority = source.Priority;
        clone.DeliveryNotificationOptions = source.DeliveryNotificationOptions;
        clone.BodyEncoding = source.BodyEncoding;
        clone.SubjectEncoding = source.SubjectEncoding;
        clone.HeadersEncoding = source.HeadersEncoding;
        clone.BodyTransferEncoding = source.BodyTransferEncoding;
    }



    private static void CopyAddresses
    (
        MailMessage source,
        MailMessage clone
    )
    {
        if (source.From != null)
        {
            clone.From = CloneMailAddress(source.From);
        }

        if (source.Sender != null)
        {
            clone.Sender = CloneMailAddress(source.Sender);
        }

        CopyAddressCollection(source.To, clone.To);
        CopyAddressCollection(source.CC, clone.CC);
        CopyAddressCollection(source.Bcc, clone.Bcc);
        CopyAddressCollection(source.ReplyToList, clone.ReplyToList);
    }



    private static void CopyHeaders
    (
        MailMessage source,
        MailMessage clone
    )
    {
        foreach (string key in source.Headers)
        {
            var values = source.Headers.GetValues(key);
            if (values != null)
            {
                foreach (var value in values)
                {
                    clone.Headers.Add(key, value);
                }
            }
        }
    }



    private static void CopyAttachments
    (
        MailMessage source,
        MailMessage clone
    )
    {
        foreach (var attachment in source.Attachments)
        {
            clone.Attachments.Add(CloneAttachment(attachment));
        }
    }



    private static void CopyAlternateViews
    (
        MailMessage source,
        MailMessage clone
    )
    {
        foreach (var view in source.AlternateViews)
        {
            clone.AlternateViews.Add(CloneAlternateView(view));
        }
    }



    // ==========================================================================
    // ToMimeString helpers
    // ==========================================================================

    // Messages for the reflection lookups that fail only on a runtime without the internal type.
    private const string MailWriterTypeMissingMessage =
        "Unable to locate the internal MailWriter type. " +
        "This runtime version may not support MIME serialization via reflection.";

    private const string SendMethodMissingMessage =
        "Unable to locate the internal MailMessage.Send or SendAsync method. " +
        "This runtime version may not support MIME serialization via reflection.";

    private const string SyncAdapterTypeMissingMessage =
        "Unable to locate the internal SyncReadWriteAdapter type. " +
        "This runtime version may not support MIME serialization via reflection.";



#pragma warning disable S3011 // Reflection on non-public members is intentional for MIME serialization
#if NET5_0_OR_GREATER
    [RequiresUnreferencedCode("Uses reflection to reach the internal MailWriter type.")]
#endif
#if NET7_0_OR_GREATER
    [RequiresDynamicCode("Uses reflection-based invocation incompatible with Native AOT.")]
#endif
    private static bool SerializeToMimeStream
    (
        MailMessage source,
        Stream stream
    )
    {
        var mailWriterType = RequireReflectionTarget
        (
            typeof(SmtpClient).Assembly.GetType("System.Net.Mail.MailWriter"),
            MailWriterTypeMissingMessage
        );

        var mailWriter = CreateMailWriter(mailWriterType, stream, out var dotStuffed);

        try
        {
            InvokeMailMessageSend(source, mailWriter);
        }
        finally
        {
            var closeMethod = mailWriterType.GetMethod
            (
                "Close",
                BindingFlags.Instance | BindingFlags.Public | BindingFlags.NonPublic
            );

            closeMethod?.Invoke(mailWriter, Array.Empty<object>());
        }

        return dotStuffed;
    }
#pragma warning restore S3011



#pragma warning disable S3011  // Reflection on non-public members is intentional for MIME serialization
#pragma warning disable VSTHRD002 // Synchronous wait is intentional — SendAsync with SyncReadWriteAdapter completes synchronously
#pragma warning disable RS0030  // GetAwaiter().GetResult() is intentional — SyncReadWriteAdapter completes synchronously
#if NET5_0_OR_GREATER
    [RequiresUnreferencedCode("Uses reflection to invoke the non-public MailMessage.Send.")]
#endif
#if NET7_0_OR_GREATER
    [RequiresDynamicCode("Uses reflection-based invocation incompatible with Native AOT.")]
#endif
    private static void InvokeMailMessageSend
    (
        MailMessage source,
        object mailWriter
    )
    {
        // The internal Send/SendAsync take (writer, sendEnvelope, allowUnicode[, token]).
        // sendEnvelope is false: with true, MailMessage writes the SMTP pickup-directory
        // envelope (X-Sender, plus one X-Receiver per To, Cc AND Bcc recipient), which would
        // disclose Bcc recipients in the EML text. allowUnicode is false so non-ASCII header
        // values are RFC 2047-encoded, as on the wire to a server without SMTPUTF8.
        const bool sendEnvelope = false;
        const bool allowUnicode = false;

        // Try synchronous Send first (.NET Framework / .NET Core / .NET 5-9)
        // Stryker disable once String,Bitwise : Stryker runs net10.0, where MailMessage has no internal Send; the net8.0/net9.0 test runs take this path
        var sendMethod = typeof(MailMessage).GetMethod
        (
            "Send",
            BindingFlags.Instance | BindingFlags.NonPublic
        );

        if (sendMethod != null)
        {
            sendMethod.Invoke(source, new[] { mailWriter, sendEnvelope, allowUnicode });
            return;
        }

        // Fall back to SendAsync<TIOAdapter> (.NET 10+)
        var sendAsyncMethod = RequireReflectionTarget
        (
            typeof(MailMessage).GetMethod
            (
                "SendAsync",
                BindingFlags.Instance | BindingFlags.NonPublic
            ),
            SendMethodMissingMessage
        );

        // SyncReadWriteAdapter sits next to the IReadWriteAdapter that constrains TIOAdapter, and
        // that namespace moved from System.Net (.NET 10) to System (.NET 11), so read it from the
        // constraint rather than naming it.
        var adapterInterface = sendAsyncMethod.GetGenericArguments()[0].GetGenericParameterConstraints()[0];

        var syncAdapterType = RequireReflectionTarget
        (
            adapterInterface.Assembly.GetType(adapterInterface.Namespace + ".SyncReadWriteAdapter"),
            SyncAdapterTypeMissingMessage
        );

        var closedMethod = sendAsyncMethod.MakeGenericMethod(syncAdapterType);
        var result = closedMethod.Invoke
        (
            source,
            new[] { mailWriter, sendEnvelope, allowUnicode, CancellationToken.None }
        );

        // Stryker disable once Statement,Block : with SyncReadWriteAdapter the task has already completed when SendAsync returns
        if (result is Task task)
        {
            task.GetAwaiter().GetResult();
        }
    }
#pragma warning restore RS0030
#pragma warning restore VSTHRD002
#pragma warning restore S3011



    // ==========================================================================
    // Shared helpers
    // ==========================================================================

    private static MailAddress CloneMailAddress
    (
        MailAddress address
    )
    {
        // MailAddress(address, null or "") is the same as MailAddress(address).
        return new MailAddress(address.Address, address.DisplayName);
    }



    private static void CopyAddressCollection
    (
        MailAddressCollection source,
        MailAddressCollection destination
    )
    {
        foreach (var address in source)
        {
            destination.Add(CloneMailAddress(address));
        }
    }



    private static Attachment CloneAttachment
    (
        Attachment source
    )
    {
        var clonedStream = CloneStream(source.ContentStream);

        var clone = new Attachment(clonedStream, CloneContentType(source.ContentType))
        {
            Name = source.Name,
            TransferEncoding = source.TransferEncoding
        };

        if (!string.IsNullOrEmpty(source.ContentId))
        {
            clone.ContentId = source.ContentId;
        }

        // Copy ContentDisposition properties. Both null checks are kept: on
        // some target frameworks the nullable annotation says `ContentDisposition`
        // is non-null (lazy-init getter), on others it is nullable — the guard
        // is defensive across the whole matrix.
        // ReSharper disable ConditionIsAlwaysTrueOrFalseAccordingToNullableAPIContract
        // Stryker disable once Logical : both getters lazily create the object, so both are always non-null
        if (source.ContentDisposition != null && clone.ContentDisposition != null)
        // ReSharper restore ConditionIsAlwaysTrueOrFalseAccordingToNullableAPIContract
        {
            clone.ContentDisposition.FileName = source.ContentDisposition.FileName;
            clone.ContentDisposition.Inline = source.ContentDisposition.Inline;
            clone.ContentDisposition.CreationDate = source.ContentDisposition.CreationDate;
            clone.ContentDisposition.ModificationDate = source.ContentDisposition.ModificationDate;
            clone.ContentDisposition.ReadDate = source.ContentDisposition.ReadDate;
            clone.ContentDisposition.Size = source.ContentDisposition.Size;
        }

        return clone;
    }



    private static AlternateView CloneAlternateView
    (
        AlternateView source
    )
    {
        var clonedStream = CloneStream(source.ContentStream);

        var clone = new AlternateView(clonedStream, CloneContentType(source.ContentType))
        {
            TransferEncoding = source.TransferEncoding,
            BaseUri = source.BaseUri
        };

        if (!string.IsNullOrEmpty(source.ContentId))
        {
            clone.ContentId = source.ContentId;
        }

        foreach (var linkedResource in source.LinkedResources)
        {
            clone.LinkedResources.Add(CloneLinkedResource(linkedResource));
        }

        return clone;
    }



    private static LinkedResource CloneLinkedResource
    (
        LinkedResource source
    )
    {
        var clonedStream = CloneStream(source.ContentStream);

        var clone = new LinkedResource(clonedStream, CloneContentType(source.ContentType))
        {
            TransferEncoding = source.TransferEncoding,
            ContentLink = source.ContentLink
        };

        if (!string.IsNullOrEmpty(source.ContentId))
        {
            clone.ContentId = source.ContentId;
        }

        return clone;
    }



    private static ContentType CloneContentType
    (
        ContentType source
    )
    {
        // Copy properties directly instead of round-tripping through
        // ToString() + header re-parsing. Parameters carries charset, name,
        // and boundary alongside any custom parameters.
        var clone = new ContentType(source.MediaType);

        // ContentType.Parameters is a lazy-init StringDictionary that is never
        // null at runtime, but is annotated as such on older TFMs — the R#
        // NRE analyzer can't see the lazy-init contract, so silence at the
        // one place it fires.
        // ReSharper disable PossibleNullReferenceException
        foreach (string? key in source.Parameters.Keys)
        {
            if (key != null)
            {
                clone.Parameters[key] = source.Parameters[key];
            }
        }
        // ReSharper restore PossibleNullReferenceException

        return clone;
    }



    private static MemoryStream CloneStream
    (
        Stream source
    )
    {
        return StreamCopy.ToMemoryStream(source);
    }



#pragma warning disable S3011 // Reflection on non-public members is intentional for MIME serialization
#if NET5_0_OR_GREATER
    [RequiresUnreferencedCode("Uses reflection to construct the internal MailWriter type.")]
#endif
#if NET7_0_OR_GREATER
    [RequiresDynamicCode("Uses reflection-based construction incompatible with Native AOT.")]
#endif
    private static object CreateMailWriter
    (
        Type mailWriterType,
        Stream stream,
        out bool dotStuffed
    )
    {
        // Try 2-parameter constructor first (net6.0+): MailWriter(Stream, bool)
        var ctor = mailWriterType.GetConstructor
        (
            bindingAttr: BindingFlags.Instance | BindingFlags.NonPublic | BindingFlags.Public,
            binder: null,
            types: new[] { typeof(Stream), typeof(bool) },
            modifiers: null
        );

        // net462 has only MailWriter(Stream); see CreateLegacyMailWriter. That writer always
        // dot-stuffs, which the caller undoes with RemoveDotStuffing.
        // Stryker disable once Equality : Stryker runs net10.0, whose build never reads the flag; the net462 test runs check it
        dotStuffed = ctor == null;

        // Stryker disable once Conditional : Stryker runs net10.0, where the two-parameter constructor always exists; the net462 test runs take the other branch
        return ctor != null
            ? ctor.Invoke(new object[] { stream, false })
            : CreateLegacyMailWriter(mailWriterType, stream);
    }



    // .NET Framework only: MailWriter(Stream). The net4x test runs execute this path (it is what
    // makes ToMimeString work there), but they run without the XPlat coverage collector, so no
    // coverage report can ever see it. Excluded as a single method for that reason.
    [ExcludeFromCodeCoverage]
#if NET5_0_OR_GREATER
    [RequiresUnreferencedCode("Uses reflection to construct the internal MailWriter type.")]
#endif
#if NET7_0_OR_GREATER
    [RequiresDynamicCode("Uses reflection-based construction incompatible with Native AOT.")]
#endif
    private static object CreateLegacyMailWriter
    (
        Type mailWriterType,
        Stream stream
    )
    {
        var legacyCtor = RequireReflectionTarget
        (
            mailWriterType.GetConstructor
            (
                bindingAttr: BindingFlags.Instance | BindingFlags.NonPublic | BindingFlags.Public,
                binder: null,
                types: new[] { typeof(Stream) },
                modifiers: null
            ),
            "Unable to create MailWriter instance. " +
            "No supported constructor found for this runtime version."
        );

        return legacyCtor.Invoke(new object[] { stream });
    }
#pragma warning restore S3011



#if NETFRAMEWORK || NETSTANDARD2_0
    /// <summary>
    /// Calls <see cref="RemoveDotStuffing"/> when the writer dot-stuffed the output.
    /// </summary>
    /// <param name="buffer">The bytes to rewrite. Only the first <paramref name="length"/> are read.</param>
    /// <param name="length">The number of bytes in <paramref name="buffer"/> that hold data.</param>
    /// <param name="dotStuffed"><see langword="true"/> when the legacy <c>MailWriter(Stream)</c> wrote <paramref name="buffer"/>.</param>
    /// <returns>The number of bytes that hold data after the rewrite.</returns>
    // A separate method so both outcomes are measured: the netstandard2.0 build's coverage run is
    // on .NET, where the writer never dot-stuffs, so ToMimeString itself only ever passes false there.
    internal static int UndoDotStuffing
    (
        byte[] buffer,
        int length,
        bool dotStuffed
    )
    {
        return dotStuffed
            ? RemoveDotStuffing(buffer, length)
            : length;
    }



    /// <summary>
    /// Undoes SMTP dot-stuffing (RFC 5321 section 4.5.2) in place: removes one leading
    /// <c>.</c> from every CRLF-delimited line that starts with <c>..</c>.
    /// </summary>
    /// <param name="buffer">The bytes to rewrite. Only the first <paramref name="length"/> are read.</param>
    /// <param name="length">The number of bytes in <paramref name="buffer"/> that hold data.</param>
    /// <returns>The number of bytes that hold data after the rewrite.</returns>
    // Dot-stuffing doubles a leading "." on every line, so a stuffed line always starts with
    // "..", and dropping one dot restores it. Lines that don't start with "." are unchanged.
    // The rewrite only ever shrinks the data, so it compacts in place without allocating.
    internal static int RemoveDotStuffing
    (
        byte[] buffer,
        int length
    )
    {
        const byte dot = (byte)'.';
        const byte carriageReturn = (byte)'\r';
        const byte lineFeed = (byte)'\n';

        var write = 0;
        var atLineStart = true;
        var previousWasCarriageReturn = false;

        for (var read = 0; read < length; read++)
        {
            var current = buffer[read];
            var isStuffingDot = atLineStart && current == dot && read + 1 < length && buffer[read + 1] == dot;

            atLineStart = previousWasCarriageReturn && current == lineFeed;
            previousWasCarriageReturn = current == carriageReturn;

            if (!isStuffingDot)
            {
                buffer[write] = current;
                write++;
            }
        }

        return write;
    }
#endif



    /// <summary>
    /// Returns <paramref name="target"/>, or throws when a reflection lookup into the
    /// System.Net.Mail internals found nothing.
    /// </summary>
    /// <returns><paramref name="target"/>, which is not null.</returns>
    /// <exception cref="InvalidOperationException"><paramref name="target"/> is null.</exception>
    // The only coverage exclusion on the MIME path. It throws only on a runtime whose internals
    // differ from every supported target framework, which no test run can produce; every real
    // serialization step around it is measured.
    [ExcludeFromCodeCoverage]
    private static T RequireReflectionTarget<T>
    (
        T? target,
        string message
    )
        where T : class
    {
        if (target == null)
        {
            throw new InvalidOperationException(message);
        }

        return target;
    }



#pragma warning disable RS0030 // BannedSymbols: sync Stream members are banned for async-first,
                               // but this wrapper forwards to an in-memory stream used by the
                               // synchronous MailWriter serialization path.
    /// <summary>
    /// Forwards to an inner <see cref="Stream"/> but absorbs Close/Dispose,
    /// so the framework's MailWriter (which closes the stream it writes to)
    /// leaves the backing <see cref="MemoryStream"/> readable.
    /// </summary>
    // The read/seek/length members are Stream-contract plumbing the MailWriter
    // serialization path never calls (it only writes, flushes, and closes), so
    // those members alone are excluded from coverage rather than exercised by an
    // artificial test. Write, Flush, Dispose and CanWrite are measured.
    private sealed class NonClosingStreamWrapper : Stream
    {
        private readonly Stream _inner;



        internal NonClosingStreamWrapper(Stream inner)
        {
            _inner = inner;
        }



        [ExcludeFromCodeCoverage]
        public override bool CanRead => _inner.CanRead;

        [ExcludeFromCodeCoverage]
        public override bool CanSeek => _inner.CanSeek;

        public override bool CanWrite => _inner.CanWrite;

        [ExcludeFromCodeCoverage]
        public override long Length => _inner.Length;

        [ExcludeFromCodeCoverage]
        public override long Position
        {
            get => _inner.Position;
            set => _inner.Position = value;
        }



        // Stryker disable once Statement,Block : the wrapped stream is always a MemoryStream, whose Flush does nothing
        public override void Flush()
        {
            _inner.Flush();
        }



        [ExcludeFromCodeCoverage]
        public override int Read(byte[] buffer, int offset, int count)
        {
            return _inner.Read(buffer, offset, count);
        }



        [ExcludeFromCodeCoverage]
        public override long Seek(long offset, SeekOrigin origin)
        {
            return _inner.Seek(offset, origin);
        }



        [ExcludeFromCodeCoverage]
        public override void SetLength(long value)
        {
            _inner.SetLength(value);
        }



        public override void Write(byte[] buffer, int offset, int count)
        {
            _inner.Write(buffer, offset, count);
        }



        // Stryker disable once Block : the body only flushes a MemoryStream and calls Stream.Dispose(bool), neither of which does anything here
        protected override void Dispose(bool disposing)
        {
            // Deliberately does not dispose _inner — that is the point of
            // this wrapper. Flush so nothing buffered is lost.
            // Stryker disable once Boolean,Block,Statement : the wrapped stream is always a MemoryStream, whose Flush does nothing
            if (disposing)
            {
                _inner.Flush();
            }

            // Stryker disable once Statement : Stream.Dispose(bool) does nothing, and the wrapped stream is deliberately left open
            base.Dispose(disposing);
        }
    }
#pragma warning restore RS0030
}
