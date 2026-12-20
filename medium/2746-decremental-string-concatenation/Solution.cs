public class Solution
{
    public int MinimizeConcatenatedLength(string[] words)
    {
        const int INF = int.MaxValue;
        // dp[a, b]: shortest built string that starts with letter a and ends with letter b
        var dp = new int[26, 26];
        Fill(dp, INF);
        string w0 = words[0];
        dp[w0[0] - 'a', w0[w0.Length - 1] - 'a'] = w0.Length;
        for (int i = 1; i < words.Length; i++)
        {
            string w = words[i];
            int f = w[0] - 'a', l = w[w.Length - 1] - 'a', n = w.Length;
            var nxt = new int[26, 26];
            Fill(nxt, INF);
            for (int a = 0; a < 26; a++)
            {
                for (int b = 0; b < 26; b++)
                {
                    int cur = dp[a, b];
                    if (cur == INF) continue;
                    int v = cur + n - (b == f ? 1 : 0); // current + w
                    if (v < nxt[a, l]) nxt[a, l] = v;
                    v = cur + n - (l == a ? 1 : 0); // w + current
                    if (v < nxt[f, b]) nxt[f, b] = v;
                }
            }
            dp = nxt;
        }
        int best = INF;
        foreach (int v in dp) best = Math.Min(best, v);
        return best;
    }

    private static void Fill(int[,] grid, int value)
    {
        for (int a = 0; a < 26; a++)
            for (int b = 0; b < 26; b++)
                grid[a, b] = value;
    }
}
