public class Solution
{
    public int MinValidStrings(string[] words, string target)
    {
        int n = target.Length;
        // reach[i] = longest prefix of some word that matches target at i
        var reach = new int[n];
        foreach (var w in words)
        {
            string s = w + "#" + target;
            int m = s.Length;
            var z = new int[m];
            int l = 0, r = 0;
            for (int i = 1; i < m; i++)
            {
                if (i < r) z[i] = Math.Min(r - i, z[i - l]);
                while (i + z[i] < m && s[z[i]] == s[i + z[i]]) z[i]++;
                if (i + z[i] > r) { l = i; r = i + z[i]; }
            }
            int off = w.Length + 1;
            for (int i = 0; i < n; i++) if (z[off + i] > reach[i]) reach[i] = z[off + i];
        }

        // from i we can jump to any of i+1 .. i+reach[i]: fewest jumps to n
        int count = 0, end = 0, far = 0;
        for (int i = 0; i < n; i++)
        {
            far = Math.Max(far, i + reach[i]);
            if (i == end)
            {
                if (far <= i) return -1;
                count++;
                end = far;
                if (end >= n) break;
            }
        }
        return count;
    }
}
