public class Solution
{
    private const int FREE = 26; // the second finger has not been placed yet

    private static int Dist(int a, int b)
    {
        if (a == FREE) return 0; // a finger's first press costs nothing
        return Math.Abs(a / 6 - b / 6) + Math.Abs(a % 6 - b % 6);
    }

    public int MinimumDistance(string word)
    {
        const int INF = int.MaxValue / 2;
        // dp[o] = least cost so far with one finger on the last typed letter
        // and the other finger on o (or FREE).
        var dp = new int[27];
        Array.Fill(dp, INF);
        dp[FREE] = 0;
        for (int i = 1; i < word.Length; i++)
        {
            int prev = word[i - 1] - 'A', cur = word[i] - 'A';
            var nxt = new int[27];
            Array.Fill(nxt, INF);
            for (int o = 0; o < 27; o++)
            {
                if (dp[o] == INF) continue;
                // The finger on prev types cur; the other one stays on o.
                nxt[o] = Math.Min(nxt[o], dp[o] + Dist(prev, cur));
                // The other finger types cur; the finger on prev stays there.
                nxt[prev] = Math.Min(nxt[prev], dp[o] + Dist(o, cur));
            }
            dp = nxt;
        }
        return dp.Min();
    }
}
