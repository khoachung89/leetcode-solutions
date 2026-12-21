public class Solution
{
    public long MinCost(int m, int n, int[][] waitCost)
    {
        // Moves and waits alternate, so every cell on the path except the first
        // and the last costs its entry price plus one wait.
        var dp = new long[n]; // dp[j] = cheapest cost to stand on (i, j), wait included
        Array.Fill(dp, long.MaxValue);
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++)
            {
                if (i == 0 && j == 0)
                {
                    dp[0] = 1;
                    continue;
                }
                long best = dp[j];
                if (j > 0 && dp[j - 1] < best) best = dp[j - 1];
                long cell = (long)(i + 1) * (j + 1);
                if (!(i == m - 1 && j == n - 1)) cell += waitCost[i][j];
                dp[j] = best + cell;
            }
        }
        return dp[n - 1];
    }
}
