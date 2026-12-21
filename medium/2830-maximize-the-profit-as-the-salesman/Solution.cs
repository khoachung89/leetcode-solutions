public class Solution
{
    public int MaximizeTheProfit(int n, IList<IList<int>> offers)
    {
        var byEnd = new List<(int start, int gold)>[n];
        for (int i = 0; i < n; i++) byEnd[i] = new List<(int, int)>();
        foreach (var o in offers) byEnd[o[1]].Add((o[0], o[2]));
        // dp[i]: best gold using only houses 0..i-1.
        var dp = new int[n + 1];
        for (int i = 0; i < n; i++)
        {
            int best = dp[i]; // house i stays unsold
            foreach (var (start, gold) in byEnd[i]) best = Math.Max(best, dp[start] + gold);
            dp[i + 1] = best;
        }
        return dp[n];
    }
}
