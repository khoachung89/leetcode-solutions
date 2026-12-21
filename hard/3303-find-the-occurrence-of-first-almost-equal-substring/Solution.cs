public class Solution
{
    private static int[] ZFunction(string t)
    {
        int n = t.Length;
        var z = new int[n];
        int l = 0, r = 0;
        for (int i = 1; i < n; i++)
        {
            if (i < r) z[i] = Math.Min(r - i, z[i - l]);
            while (i + z[i] < n && t[z[i]] == t[i + z[i]]) z[i]++;
            if (i + z[i] > r) { l = i; r = i + z[i]; }
        }
        return z;
    }

    private static string Rev(string x)
    {
        var a = x.ToCharArray();
        Array.Reverse(a);
        return new string(a);
    }

    public int MinStartingIndex(string s, string pattern)
    {
        int n = s.Length, m = pattern.Length;
        var z1 = ZFunction(pattern + "\0" + s);           // common prefix of s[i..] and pattern
        var z2 = ZFunction(Rev(pattern) + "\0" + Rev(s)); // common suffix, on reversed strings
        for (int i = 0; i + m <= n; i++)
        {
            int pre = z1[m + 1 + i];
            int suf = z2[m + 1 + (n - i - m)];
            if (pre + suf >= m - 1) return i;
        }
        return -1;
    }
}
