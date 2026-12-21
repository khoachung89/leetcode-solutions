public class Solution
{
    public long MaximumScore(int[][] grid)
    {
        int n = grid.Length;
        const long NEG = long.MinValue / 4;
        // g[p, a]: best score of the columns already closed, when the previous
        // column has black height p and the current column has black height a
        var g = new long[n + 1, n + 1];
        for (int p = 1; p <= n; p++)
            for (int a = 0; a <= n; a++) g[p, a] = NEG;
        var pre = new long[n + 1];
        var pm = new long[n + 1];
        var sm = new long[n + 2];
        for (int j = 0; j < n; j++)
        {
            for (int r = 0; r < n; r++) pre[r + 1] = pre[r] + grid[r][j];
            var ng = new long[n + 1, n + 1];
            for (int a = 0; a <= n; a++)
            {
                // column j has height a; it scores rows a .. max(p, b) - 1
                long best = NEG;
                for (int p = 0; p <= n; p++)
                {
                    best = Math.Max(best, g[p, a]);
                    pm[p] = best; // max over p' <= p
                }
                sm[n + 1] = NEG;
                for (int p = n; p >= 0; p--)
                    sm[p] = Math.Max(sm[p + 1], g[p, a] + Math.Max(0, pre[p] - pre[a]));
                for (int b = 0; b <= n; b++)
                    ng[a, b] = Math.Max(pm[b] + Math.Max(0, pre[b] - pre[a]), sm[b + 1]);
            }
            g = ng;
        }
        // no column after the last one: its right neighbour has height 0
        long ans = 0;
        for (int a = 0; a <= n; a++) ans = Math.Max(ans, g[a, 0]);
        return ans;
    }
}
