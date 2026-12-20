public class Solution
{
    public string ValidIPAddress(string queryIP)
    {
        var v4 = queryIP.Split('.');
        if (v4.Length == 4 && v4.All(IsV4Part)) return "IPv4";
        var v6 = queryIP.Split(':');
        if (v6.Length == 8 && v6.All(IsV6Part)) return "IPv6";
        return "Neither";
    }

    private static bool IsV4Part(string p)
    {
        if (p.Length < 1 || p.Length > 3 || !p.All(c => c >= '0' && c <= '9')) return false;
        if (p.Length > 1 && p[0] == '0') return false; // leading zero
        return int.Parse(p) <= 255;
    }

    private static bool IsV6Part(string p)
    {
        return p.Length >= 1 && p.Length <= 4 && p.All(Uri.IsHexDigit);
    }
}
