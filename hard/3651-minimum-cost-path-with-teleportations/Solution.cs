public class Solution
{
    public int MinCost(int[][] grid, int k)
    {
        int m = grid.Length, n = grid[0].Length;
        const int INF = int.MaxValue / 2;
        // cells by value, largest first
        var cells = new List<(int v, int i, int j)>();
        for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) cells.Add((grid[i][j], i, j));
        cells.Sort((a, b) => b.v.CompareTo(a.v));
        int[,] dp = null;
        for (int t = 0; t <= k; t++)
        {
            // tele[i, j]: cheapest way to land on (i, j) by a teleport after round t - 1
            var tele = new int[m, n];
            for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) tele[i, j] = INF;
            if (dp != null)
            {
                int best = INF;
                int idx = 0;
                while (idx < cells.Count)
                {
                    int v = cells[idx].v;
                    int j2 = idx;
                    while (j2 < cells.Count && cells[j2].v == v)
                    {
                        best = Math.Min(best, dp[cells[j2].i, cells[j2].j]);
                        j2++;
                    }
                    for (int p = idx; p < j2; p++) tele[cells[p].i, cells[p].j] = best;
                    idx = j2;
                }
            }
            var cur = new int[m, n];
            for (int i = 0; i < m; i++)
            {
                for (int j = 0; j < n; j++)
                {
                    int c;
                    if (i == 0 && j == 0) c = 0;
                    else
                    {
                        c = tele[i, j];
                        if (i > 0) c = Math.Min(c, cur[i - 1, j] + grid[i][j]);
                        if (j > 0) c = Math.Min(c, cur[i, j - 1] + grid[i][j]);
                    }
                    cur[i, j] = c;
                }
            }
            dp = cur;
        }
        return dp[m - 1, n - 1];
    }
}
