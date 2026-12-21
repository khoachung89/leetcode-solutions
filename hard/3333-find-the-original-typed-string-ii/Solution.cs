public class Solution
{
    private const long Mod = 1_000_000_007;

    public int PossibleStringCount(string word, int k)
    {
        var runs = new List<int>();
        for (int i = 0; i < word.Length;)
        {
            int j = i;
            while (j < word.Length && word[j] == word[i]) j++;
            runs.Add(j - i);
            i = j;
        }
        long total = 1;
        foreach (int r in runs) total = total * r % Mod;
        int m = runs.Count;
        if (m >= k) return (int)total; // every choice already has length >= m >= k
        // Count choices whose length is below k. Each run keeps 1 letter plus 0..r-1 extras;
        // the extras must total at most k - 1 - m.
        int limit = k - 1 - m;
        var dp = new long[limit + 1];
        dp[0] = 1; // dp[e] = ways to use exactly e extras so far
        var pre = new long[limit + 2];
        foreach (int r in runs)
        {
            for (int e = 0; e <= limit; e++) pre[e + 1] = (pre[e] + dp[e]) % Mod;
            var next = new long[limit + 1];
            // next[e] = dp[e] + dp[e-1] + ... + dp[e-(r-1)]
            for (int e = 0; e <= limit; e++) next[e] = (pre[e + 1] - pre[Math.Max(0, e - r + 1)] + Mod) % Mod;
            dp = next;
        }
        long below = 0;
        foreach (long v in dp) below = (below + v) % Mod;
        return (int)((total - below + Mod) % Mod);
    }
}
