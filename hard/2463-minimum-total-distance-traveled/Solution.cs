public class Solution
{
    public long MinimumTotalDistance(IList<int> robot, int[][] factory)
    {
        var r = robot.OrderBy(x => x).ToArray();
        var f = factory.OrderBy(x => x[0]).ToArray();
        int n = r.Length;
        const long INF = long.MaxValue / 4;
        // dp[i]: cheapest way to repair the first i robots with the factories seen so far.
        var dp = new long[n + 1];
        for (int i = 1; i <= n; i++) dp[i] = INF;
        foreach (var fac in f)
        {
            long pos = fac[0];
            int limit = fac[1];
            var next = (long[])dp.Clone(); // this factory repairs nobody
            for (int i = 1; i <= n; i++)
            {
                long cost = 0;
                // This factory takes robots i-k .. i-1 (the last k of the first i).
                for (int k = 1; k <= Math.Min(limit, i); k++)
                {
                    cost += Math.Abs(r[i - k] - pos);
                    if (dp[i - k] < INF && dp[i - k] + cost < next[i]) next[i] = dp[i - k] + cost;
                }
            }
            dp = next;
        }
        return dp[n];
    }
}
