public class Solution
{
    public int CherryPickup(int[][] grid)
    {
        int n = grid.Length;
        const int NEG = int.MinValue / 2;
        // dp[r1, r2]: best cherries when two walkers have each made k steps
        // and stand on rows r1 and r2 (columns are k - r1 and k - r2).
        var dp = NewTable(n, NEG);
        dp[0, 0] = grid[0][0];
        for (int k = 1; k < 2 * n - 1; k++)
        {
            var nxt = NewTable(n, NEG);
            int lo = Math.Max(0, k - n + 1), hi = Math.Min(n - 1, k);
            for (int r1 = lo; r1 <= hi; r1++)
            {
                int c1 = k - r1;
                if (grid[r1][c1] == -1) continue;
                for (int r2 = r1; r2 <= hi; r2++)
                {
                    int c2 = k - r2;
                    if (grid[r2][c2] == -1) continue;
                    int best = dp[r1, r2];
                    if (r1 > 0) best = Math.Max(best, dp[r1 - 1, r2]);
                    if (r2 > 0) best = Math.Max(best, dp[r1, r2 - 1]);
                    if (r1 > 0 && r2 > 0) best = Math.Max(best, dp[r1 - 1, r2 - 1]);
                    if (best == NEG) continue;
                    int gain = grid[r1][c1];
                    if (r1 != r2) gain += grid[r2][c2];
                    nxt[r1, r2] = best + gain;
                }
            }
            dp = nxt;
        }
        return Math.Max(0, dp[n - 1, n - 1]);
    }

    private static int[,] NewTable(int n, int fill)
    {
        var t = new int[n, n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                t[i, j] = fill;
        return t;
    }
}
