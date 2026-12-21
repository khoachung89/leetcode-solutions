public class Solution
{
    private const long MOD = 1_000_000_007;

    public int NumberOfRoutes(string[] grid, int d)
    {
        int n = grid.Length, m = grid[0].Length;
        int up = (int)Math.Sqrt(d * d - 1);
        while ((up + 1) * (up + 1) <= d * d - 1) up++;
        while (up * up > d * d - 1) up--;

        // out[c] = sum of vals[c - radius .. c + radius] for open cells of row r
        long[] Window(long[] vals, int r, int radius)
        {
            var pre = new long[m + 1];
            for (int c = 0; c < m; c++) pre[c + 1] = (pre[c] + vals[c]) % MOD;
            var res = new long[m];
            for (int c = 0; c < m; c++)
            {
                if (grid[r][c] != '.') continue;
                int lo = Math.Max(0, c - radius), hi = Math.Min(m - 1, c + radius);
                res[c] = ((pre[hi + 1] - pre[lo]) % MOD + MOD) % MOD;
            }
            return res;
        }

        var enter = new long[m];
        for (int c = 0; c < m; c++) enter[c] = grid[n - 1][c] == '.' ? 1 : 0;
        for (int r = n - 1; r >= 0; r--)
        {
            var ready = Window(enter, r, d);
            if (r == 0)
            {
                long total = 0;
                foreach (var v in ready) total = (total + v) % MOD;
                return (int)total;
            }
            enter = Window(ready, r - 1, up);
        }
        return 0;
    }
}
