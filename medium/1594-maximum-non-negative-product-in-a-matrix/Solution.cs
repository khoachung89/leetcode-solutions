public class Solution
{
    public int MaxProductPath(int[][] grid)
    {
        // |product| <= 4^29 < 2^63, so long is exact
        int m = grid.Length, n = grid[0].Length;
        var hi = new long[n];
        var lo = new long[n];
        for (int r = 0; r < m; r++)
        {
            for (int c = 0; c < n; c++)
            {
                long v = grid[r][c];
                if (r == 0 && c == 0) { hi[c] = lo[c] = v; continue; }
                long best = long.MinValue, worst = long.MaxValue;
                if (r > 0)
                {
                    best = Math.Max(best, Math.Max(hi[c] * v, lo[c] * v));
                    worst = Math.Min(worst, Math.Min(hi[c] * v, lo[c] * v));
                }
                if (c > 0)
                {
                    best = Math.Max(best, Math.Max(hi[c - 1] * v, lo[c - 1] * v));
                    worst = Math.Min(worst, Math.Min(hi[c - 1] * v, lo[c - 1] * v));
                }
                hi[c] = best;
                lo[c] = worst;
            }
        }
        long ans = hi[n - 1];
        return ans < 0 ? -1 : (int)(ans % 1_000_000_007L);
    }
}
