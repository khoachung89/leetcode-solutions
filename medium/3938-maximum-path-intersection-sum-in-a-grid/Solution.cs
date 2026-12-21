public class Solution
{
    public int MaxScore(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        // shared cells form one straight run: any run of 2+ cells is achievable,
        // a single cell only away from the border
        int ans = int.MinValue;
        for (int i = 0; i < m; i++) ans = Math.Max(ans, BestRun(n, r => grid[i][r]));
        for (int j = 0; j < n; j++) ans = Math.Max(ans, BestRun(m, r => grid[r][j]));
        for (int i = 1; i < m - 1; i++)
            for (int j = 1; j < n - 1; j++) ans = Math.Max(ans, grid[i][j]);
        return ans;
    }

    // largest sum of a contiguous run of at least 2 cells; get(r) reads cell r
    private static int BestRun(int len, Func<int, int> get)
    {
        int best = int.MinValue, pre = get(0), minPre = 0, prevPre = 0;
        for (int r = 1; r < len; r++)
        {
            prevPre = pre;
            pre += get(r);
            best = Math.Max(best, pre - minPre);
            minPre = Math.Min(minPre, prevPre);
        }
        return best;
    }
}
