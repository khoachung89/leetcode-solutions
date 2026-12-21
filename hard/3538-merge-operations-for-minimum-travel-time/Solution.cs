public class Solution
{
    public int MinTravelTime(int l, int n, int k, int[] position, int[] time)
    {
        const long INF = long.MaxValue;
        var pre = new long[n + 1]; // pre[i] = time[0] + ... + time[i - 1]
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + time[i];
        // dp[j, p, c]: last kept sign j, kept sign before it p (none = index n), c signs removed.
        var dp = new long[n, n + 1, k + 1];
        for (int a = 0; a < n; a++)
            for (int b = 0; b <= n; b++)
                for (int c = 0; c <= k; c++) dp[a, b, c] = INF;
        dp[0, n, 0] = 0;
        for (int j = 0; j < n - 1; j++)
        {
            for (int p = 0; p <= n; p++)
            {
                if (p >= j && p != n) continue;
                int start = p == n ? 0 : p + 1;
                long rate = pre[j + 1] - pre[start]; // time of sign j after the merges
                for (int c = 0; c <= k; c++)
                {
                    long cur = dp[j, p, c];
                    if (cur == INF) continue;
                    for (int q = j + 1; q < Math.Min(n, j + 2 + k - c); q++)
                    {
                        int nc = c + q - j - 1;
                        long val = cur + (position[q] - position[j]) * rate;
                        if (val < dp[q, j, nc]) dp[q, j, nc] = val;
                    }
                }
            }
        }
        long ans = INF;
        for (int p = 0; p <= n; p++) ans = Math.Min(ans, dp[n - 1, p, k]);
        return (int)ans;
    }
}
