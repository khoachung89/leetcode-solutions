public class Solution
{
    public int CherryPickup(int[][] grid)
    {
        int rows = grid.Length, cols = grid[0].Length;
        const int NEG = int.MinValue;
        // dp[a, b]: best total so far with robot 1 in column a and robot 2 in column b.
        var dp = new int[cols, cols];
        Fill(dp, NEG);
        dp[0, cols - 1] = grid[0][0] + (cols > 1 ? grid[0][cols - 1] : 0);
        for (int r = 1; r < rows; r++)
        {
            var next = new int[cols, cols];
            Fill(next, NEG);
            for (int a = 0; a < cols; a++)
            {
                for (int b = 0; b < cols; b++)
                {
                    int best = NEG;
                    for (int pa = a - 1; pa <= a + 1; pa++)
                    {
                        if (pa < 0 || pa >= cols) continue;
                        for (int pb = b - 1; pb <= b + 1; pb++)
                        {
                            if (pb >= 0 && pb < cols && dp[pa, pb] > best) best = dp[pa, pb];
                        }
                    }
                    if (best == NEG) continue;
                    next[a, b] = best + grid[r][a] + (a != b ? grid[r][b] : 0);
                }
            }
            dp = next;
        }
        int ans = 0;
        foreach (int v in dp) if (v > ans) ans = v;
        return ans;
    }

    private static void Fill(int[,] m, int value)
    {
        for (int i = 0; i < m.GetLength(0); i++)
            for (int j = 0; j < m.GetLength(1); j++)
                m[i, j] = value;
    }
}
