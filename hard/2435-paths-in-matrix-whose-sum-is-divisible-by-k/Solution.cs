public class Solution
{
    public int NumberOfPaths(int[][] grid, int k)
    {
        const int MOD = 1_000_000_007;
        int m = grid.Length, n = grid[0].Length;
        // dp[j * k + r] = paths reaching (current row, j) whose sum % k == r.
        var dp = new int[n * k];
        for (int i = 0; i < m; i++)
        {
            var next = new int[n * k];
            for (int j = 0; j < n; j++)
            {
                int v = grid[i][j] % k, b = j * k;
                if (i == 0 && j == 0) { next[v] = 1; continue; }
                for (int r = 0; r < k; r++)
                {
                    long ways = 0;
                    if (i > 0) ways += dp[b + r];
                    if (j > 0) ways += next[b - k + r];
                    if (ways != 0)
                    {
                        int nr = (r + v) % k;
                        next[b + nr] = (int)((next[b + nr] + ways) % MOD);
                    }
                }
            }
            dp = next;
        }
        return dp[(n - 1) * k];
    }
}
