public class Solution
{
    public int MinSkips(int[] dist, int speed, int hoursBefore)
    {
        // Work in "distance units": time * speed. Every time is then an integer
        // and a whole hour is a multiple of speed.
        int n = dist.Length;
        const long INF = long.MaxValue / 4;
        var dp = new long[n + 1]; // dp[j]: earliest arrival with j skips so far
        Array.Fill(dp, INF);
        dp[0] = 0;
        for (int i = 0; i < n - 1; i++)
        {
            long d = dist[i];
            for (int j = i + 1; j >= 0; j--) // descending: dp[j - 1] is still the old value
            {
                long wait = dp[j] < INF ? (dp[j] + d + speed - 1) / speed * speed : INF;
                long skip = j > 0 && dp[j - 1] < INF ? dp[j - 1] + d : INF;
                dp[j] = Math.Min(wait, skip);
            }
        }
        long limit = (long)hoursBefore * speed;
        for (int j = 0; j < n; j++)
        {
            if (dp[j] < INF && dp[j] + dist[n - 1] <= limit) return j; // no rest after the last road
        }
        return -1;
    }
}
