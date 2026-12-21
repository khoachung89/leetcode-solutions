public class Solution
{
    public int MaxPathScore(int[][] grid, int k)
    {
        int m = grid.Length, n = grid[0].Length;
        // a path visits m + n - 1 cells, so a larger budget changes nothing
        k = Math.Min(k, m + n - 1);
        int K = k + 1;
        // dp[j * K + c]: best score reaching (row, j) with total cost exactly c, -1 if impossible
        var dp = new int[n * K];
        Array.Fill(dp, -1);
        for (int i = 0; i < m; i++)
        {
            var next = new int[n * K];
            Array.Fill(next, -1);
            for (int j = 0; j < n; j++)
            {
                int v = grid[i][j];
                int c = v != 0 ? 1 : 0;
                if (i == 0 && j == 0)
                {
                    if (c <= k) next[c] = v;
                    continue;
                }
                for (int t = c; t <= k; t++)
                {
                    int b = -1;
                    if (i > 0 && dp[j * K + t - c] > b) b = dp[j * K + t - c];
                    if (j > 0 && next[(j - 1) * K + t - c] > b) b = next[(j - 1) * K + t - c];
                    if (b >= 0) next[j * K + t] = b + v;
                }
            }
            dp = next;
        }
        int best = -1;
        for (int t = 0; t <= k; t++) best = Math.Max(best, dp[(n - 1) * K + t]);
        return best;
    }
}
