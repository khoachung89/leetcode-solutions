public class Solution
{
    public int CountPathsWithXorValue(int[][] grid, int k)
    {
        const long Mod = 1_000_000_007;
        int m = grid.Length, n = grid[0].Length;
        // dp[j][x] = number of paths reaching (row, j) whose XOR is x
        var dp = new long[n][];
        for (int j = 0; j < n; j++) dp[j] = new long[16];
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++)
            {
                int v = grid[i][j];
                var ways = new long[16];
                if (i == 0 && j == 0)
                {
                    ways[v] = 1;
                }
                else
                {
                    for (int x = 0; x < 16; x++)
                    {
                        long total = 0;
                        if (i > 0) total += dp[j][x];
                        if (j > 0) total += dp[j - 1][x];
                        if (total != 0) ways[x ^ v] = (ways[x ^ v] + total) % Mod;
                    }
                }
                dp[j] = ways;
            }
        }
        return (int)dp[n - 1][k];
    }
}
