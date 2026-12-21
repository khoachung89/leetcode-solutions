public class Solution
{
    public int[][] MinAbsDiff(int[][] grid, int k)
    {
        int m = grid.Length, n = grid[0].Length;
        var ans = new int[m - k + 1][];
        for (int i = 0; i + k <= m; i++)
        {
            ans[i] = new int[n - k + 1];
            for (int j = 0; j + k <= n; j++)
            {
                var vals = new int[k * k];
                int t = 0;
                for (int r = i; r < i + k; r++)
                    for (int c = j; c < j + k; c++) vals[t++] = grid[r][c];
                Array.Sort(vals);
                int best = int.MaxValue;
                for (t = 0; t + 1 < vals.Length; t++)
                    if (vals[t + 1] != vals[t]) best = Math.Min(best, vals[t + 1] - vals[t]);
                ans[i][j] = best == int.MaxValue ? 0 : best;
            }
        }
        return ans;
    }
}
