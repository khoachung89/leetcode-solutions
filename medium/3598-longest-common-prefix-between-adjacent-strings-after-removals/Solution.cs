public class Solution
{
    public int[] LongestCommonPrefix(string[] words)
    {
        int n = words.Length;
        var pairs = new int[Math.Max(0, n - 1)];
        for (int i = 0; i + 1 < n; i++) pairs[i] = Lcp(words[i], words[i + 1]);
        // prefix[i]: best of pairs[0..i-1]; suffix[i]: best of pairs[i..]
        var prefix = new int[n];
        for (int i = 1; i < n; i++) prefix[i] = Math.Max(prefix[i - 1], pairs[i - 1]);
        var suffix = new int[n + 1];
        for (int i = n - 2; i >= 0; i--) suffix[i] = Math.Max(suffix[i + 1], pairs[i]);
        var ans = new int[n];
        for (int i = 0; i < n; i++)
        {
            int best = 0;
            if (i >= 2) best = prefix[i - 1]; // pairs fully left of i
            if (i + 1 < n) best = Math.Max(best, suffix[i + 1]); // pairs fully right of i
            if (i > 0 && i < n - 1) best = Math.Max(best, Lcp(words[i - 1], words[i + 1])); // the new pair across the gap
            ans[i] = best;
        }
        return ans;
    }

    private static int Lcp(string a, string b)
    {
        int i = 0;
        while (i < a.Length && i < b.Length && a[i] == b[i]) i++;
        return i;
    }
}
