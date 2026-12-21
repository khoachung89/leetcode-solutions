public class Solution
{
    public int UniquePaths(int[][] grid)
    {
        const long MOD = 1_000_000_007;
        int m = grid.Length, n = grid[0].Length;
        // right[i, j] / down[i, j]: ways to enter (i, j) moving right / down
        var right = new long[m + 1, n + 1];
        var down = new long[m + 1, n + 1];
        right[0, 0] = 1;
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++)
            {
                long r = right[i, j], d = down[i, j];
                if (r == 0 && d == 0) continue;
                if (grid[i][j] == 0)
                {
                    long t = (r + d) % MOD;
                    right[i, j + 1] = (right[i, j + 1] + t) % MOD;
                    down[i + 1, j] = (down[i + 1, j] + t) % MOD;
                }
                else
                {
                    // a mirror turns right-moving into down-moving and vice versa
                    down[i + 1, j] = (down[i + 1, j] + r) % MOD;
                    right[i, j + 1] = (right[i, j + 1] + d) % MOD;
                }
            }
        }
        return (int)((right[m - 1, n - 1] + down[m - 1, n - 1]) % MOD);
    }
}
