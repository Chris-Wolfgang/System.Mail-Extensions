using System.Linq;
using System.Reflection;
using System.Runtime.Versioning;
using Xunit;
using Assert = Xunit.Assert;
#pragma warning disable CA1707

namespace Wolfgang.Extensions.Mail.Tests.Unit;

/// <summary>
/// Pins which build of the library each test target framework loads, so a TFM or packaging
/// change cannot silently stop testing one of the shipped builds.
/// </summary>
/// <remarks>
/// The library ships net462, netstandard2.0, netstandard2.1 and net8.0+ builds. NuGet's
/// nearest-framework rule picks one per test TFM: net4x loads net462, net5.0-net7.0 load
/// netstandard2.1 and net8.0+ load their own build. Tests.NetStandard20 compiles this file with
/// LIBRARY_BUILD_NETSTANDARD2_0 and references the netstandard2.0 build on every TFM it runs.
/// </remarks>
public class LibraryBuildTargetFrameworkTests
{
    [Fact]
    public void TargetFramework_when_tests_run_is_the_expected_library_build()
    {
        Assert.Equal
        (
            ExpectedLibraryFramework(),
            FrameworkName(typeof(MailMessageExtensions).Assembly)
        );
    }



    private static string? ExpectedLibraryFramework()
    {
#if LIBRARY_BUILD_NETSTANDARD2_0
        return ".NETStandard,Version=v2.0";
#elif NETFRAMEWORK
        return ".NETFramework,Version=v4.6.2";
#elif NET8_0_OR_GREATER
        // net8.0+ test TFMs load the library build of the same TFM.
        return FrameworkName(typeof(LibraryBuildTargetFrameworkTests).Assembly);
#else
        return ".NETStandard,Version=v2.1";
#endif
    }



    private static string? FrameworkName(Assembly assembly)
    {
        return assembly
            .GetCustomAttributes(typeof(TargetFrameworkAttribute), inherit: false)
            .Cast<TargetFrameworkAttribute>()
            .Single()
            .FrameworkName;
    }
}
