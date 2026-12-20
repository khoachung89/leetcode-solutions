public class Solution
{
    public long MaxTaxiEarnings(int n, int[][] rides)
    {
        var ending = new List<(int start, long gain)>[n + 1]; // rides grouped by drop-off point
        for (int i = 0; i <= n; i++) ending[i] = new List<(int, long)>();
        foreach (var r in rides) ending[r[1]].Add((r[0], (long)r[1] - r[0] + r[2]));
        var dp = new long[n + 1]; // dp[p] = best earnings once the taxi has reached p
        for (int p = 1; p <= n; p++)
        {
            long best = dp[p - 1];
            foreach (var (start, gain) in ending[p]) best = Math.Max(best, dp[start] + gain);
            dp[p] = best;
        }
        return dp[n];
    }
}
