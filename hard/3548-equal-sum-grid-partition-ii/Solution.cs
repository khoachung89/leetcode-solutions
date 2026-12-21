public class Solution
{
    public bool CanPartitionGrid(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var transposed = new int[n][];
        for (int j = 0; j < n; j++)
        {
            transposed[j] = new int[m];
            for (int i = 0; i < m; i++) transposed[j][i] = grid[i][j];
        }
        return Horizontal(grid) || Horizontal(transposed);
    }

    // Tries every horizontal cut of g; vertical cuts are horizontal cuts of the transpose.
    private static bool Horizontal(int[][] g)
    {
        int m = g.Length, n = g[0].Length;
        var rowSum = new long[m];
        long total = 0;
        var topCnt = new Dictionary<long, int>();
        var botCnt = new Dictionary<long, int>();
        for (int i = 0; i < m; i++)
            foreach (int v in g[i])
            {
                rowSum[i] += v;
                botCnt[v] = botCnt.GetValueOrDefault(v) + 1;
            }
        total = rowSum.Sum();

        // Can a cell worth diff leave rows r1..r2 (all columns) connected?
        bool Removable(int r1, int r2, Dictionary<long, int> cnt, long diff)
        {
            int h = r2 - r1 + 1;
            if (h >= 2 && n >= 2) return cnt.GetValueOrDefault(diff) > 0;
            if (h == 1) return g[r1][0] == diff || g[r1][n - 1] == diff;
            return g[r1][0] == diff || g[r2][0] == diff; // a single column
        }

        long top = 0;
        for (int i = 0; i < m - 1; i++) // cut below row i
        {
            top += rowSum[i];
            foreach (int v in g[i])
            {
                topCnt[v] = topCnt.GetValueOrDefault(v) + 1;
                botCnt[v] -= 1;
            }
            long bottom = total - top;
            if (top == bottom) return true;
            if (top > bottom && Removable(0, i, topCnt, top - bottom)) return true;
            if (bottom > top && Removable(i + 1, m - 1, botCnt, bottom - top)) return true;
        }
        return false;
    }
}
