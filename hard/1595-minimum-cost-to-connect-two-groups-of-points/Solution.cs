public class Solution
{
    public int ConnectTwoGroups(IList<IList<int>> cost)
    {
        int m = cost.Count, n = cost[0].Count, full = 1 << n;
        const int Inf = int.MaxValue;
        // cheapest edge into each point of the second group
        var minCol = new int[n];
        for (int j = 0; j < n; j++)
        {
            minCol[j] = Inf;
            for (int i = 0; i < m; i++) minCol[j] = Math.Min(minCol[j], cost[i][j]);
        }
        // dp[mask]: each processed row joined to one column; mask = columns reached
        var dp = new int[full];
        Array.Fill(dp, Inf);
        dp[0] = 0;
        for (int i = 0; i < m; i++)
        {
            var nxt = new int[full];
            Array.Fill(nxt, Inf);
            for (int mask = 0; mask < full; mask++)
            {
                if (dp[mask] == Inf) continue;
                for (int j = 0; j < n; j++)
                {
                    int nm = mask | (1 << j);
                    int val = dp[mask] + cost[i][j];
                    if (val < nxt[nm]) nxt[nm] = val;
                }
            }
            dp = nxt;
        }
        int ans = Inf;
        for (int mask = 0; mask < full; mask++)
        {
            if (dp[mask] == Inf) continue;
            int extra = 0; // columns no row reached use their cheapest row
            for (int j = 0; j < n; j++) if (((mask >> j) & 1) == 0) extra += minCol[j];
            ans = Math.Min(ans, dp[mask] + extra);
        }
        return ans;
    }
}
