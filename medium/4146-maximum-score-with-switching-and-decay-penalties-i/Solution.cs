public class Solution
{
    public long MaxScore(int[][] events, int[][] transitionCost, int[] decay)
    {
        int n = events.Length;
        const long NEG = long.MinValue / 4;
        // dp[s, k] = best score so far, ending in state s with a run of length k (k >= 1)
        var dp = new long[3, n + 1];
        var next = new long[3, n + 1];
        for (int s = 0; s < 3; s++)
        {
            for (int k = 0; k <= n; k++) dp[s, k] = NEG;
            dp[s, 1] = events[0][s];
        }
        var best = new long[3];
        for (int i = 1; i < n; i++)
        {
            for (int s = 0; s < 3; s++)
            {
                best[s] = NEG;
                for (int k = 1; k <= i; k++) best[s] = Math.Max(best[s], dp[s, k]);
            }
            for (int cur = 0; cur < 3; cur++)
            {
                long ev = events[i][cur];
                long sw = NEG;
                for (int prev = 0; prev < 3; prev++)
                    if (prev != cur) sw = Math.Max(sw, best[prev] - transitionCost[prev][cur]);
                next[cur, 0] = NEG;
                next[cur, 1] = sw + ev;
                // stay: a run of length k becomes k + 1 and pays decay * k
                for (int k = 1; k <= i; k++)
                    next[cur, k + 1] = dp[cur, k] == NEG ? NEG : dp[cur, k] + ev - (long)decay[cur] * k;
            }
            (dp, next) = (next, dp);
        }
        long ans = NEG;
        for (int s = 0; s < 3; s++)
            for (int k = 1; k <= n; k++) ans = Math.Max(ans, dp[s, k]);
        return ans;
    }
}
