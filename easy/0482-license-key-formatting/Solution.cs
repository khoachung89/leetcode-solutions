public class Solution
{
    public string LicenseKeyFormatting(string s, int k)
    {
        string chars = s.Replace("-", "").ToUpperInvariant();
        // Only the first group may be short, so cut groups from the right end.
        int first = chars.Length % k == 0 ? k : chars.Length % k;
        var groups = new List<string>();
        if (chars.Length > 0) groups.Add(chars.Substring(0, Math.Min(first, chars.Length)));
        for (int i = first; i < chars.Length; i += k) groups.Add(chars.Substring(i, k));
        return string.Join("-", groups);
    }
}
