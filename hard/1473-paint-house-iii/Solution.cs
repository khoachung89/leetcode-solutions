public class Solution
{
    public int MinCost(int[] houses, int[][] cost, int m, int n, int target)
    {
        const int INF = int.MaxValue / 2;
        // dp[c, t]: cheapest way to handle the houses so far, the last one colour c, forming t neighbourhoods.
        var dp = NewTable(n, target + 1, INF);
        for (int c = 0; c < n; c++)
        {
            if (houses[0] == 0) dp[c, 1] = cost[0][c];
            else if (houses[0] == c + 1) dp[c, 1] = 0;
        }
        for (int i = 1; i < m; i++)
        {
            // For each t, the best and second-best colour of the previous house.
            var best1 = Enumerable.Repeat(INF, target + 1).ToArray();
            var best1c = Enumerable.Repeat(-1, target + 1).ToArray();
            var best2 = Enumerable.Repeat(INF, target + 1).ToArray();
            for (int c = 0; c < n; c++)
            {
                for (int t = 1; t <= target; t++)
                {
                    int v = dp[c, t];
                    if (v < best1[t])
                    {
                        best2[t] = best1[t];
                        best1[t] = v;
                        best1c[t] = c;
                    }
                    else if (v < best2[t])
                    {
                        best2[t] = v;
                    }
                }
            }
            var next = NewTable(n, target + 1, INF);
            for (int c = 0; c < n; c++)
            {
                if (houses[i] != 0 && houses[i] != c + 1) continue;
                int paint = houses[i] == 0 ? cost[i][c] : 0;
                for (int t = 1; t <= target; t++)
                {
                    int diff = best1c[t - 1] == c ? best2[t - 1] : best1[t - 1];
                    int prev = Math.Min(dp[c, t], diff);
                    if (prev < INF) next[c, t] = prev + paint;
                }
            }
            dp = next;
        }
        int ans = INF;
        for (int c = 0; c < n; c++) ans = Math.Min(ans, dp[c, target]);
        return ans >= INF ? -1 : ans;
    }

    private static int[,] NewTable(int rows, int cols, int value)
    {
        var table = new int[rows, cols];
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                table[r, c] = value;
        return table;
    }
}
