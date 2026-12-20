public class Solution
{
    public int MinCost(int maxTime, int[][] edges, int[] passingFees)
    {
        int n = passingFees.Length;
        const int INF = int.MaxValue / 2;
        // dp[t, v] = cheapest fee total to stand at city v after exactly t minutes.
        var dp = new int[maxTime + 1, n];
        for (int t = 0; t <= maxTime; t++)
            for (int v = 0; v < n; v++) dp[t, v] = INF;
        dp[0, 0] = passingFees[0];
        for (int t = 1; t <= maxTime; t++)
        {
            foreach (var e in edges)
            {
                int x = e[0], y = e[1], w = e[2];
                if (w > t) continue;
                // Roads are two-way: relax both directions.
                if (dp[t - w, x] + passingFees[y] < dp[t, y]) dp[t, y] = dp[t - w, x] + passingFees[y];
                if (dp[t - w, y] + passingFees[x] < dp[t, x]) dp[t, x] = dp[t - w, y] + passingFees[x];
            }
        }
        int best = INF;
        for (int t = 0; t <= maxTime; t++) best = Math.Min(best, dp[t, n - 1]);
        return best >= INF ? -1 : best;
    }
}
