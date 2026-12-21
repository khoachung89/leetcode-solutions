public class Solution
{
    public int MaxScore(IList<IList<int>> grid)
    {
        int m = grid.Count, n = grid[0].Count;
        var low = new int[m, n]; // min over the rectangle (0,0)..(i,j)
        int best = int.MinValue;
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++)
            {
                int before = int.MaxValue;
                if (i > 0) before = Math.Min(before, low[i - 1, j]);
                if (j > 0) before = Math.Min(before, low[i, j - 1]);
                if (before != int.MaxValue) best = Math.Max(best, grid[i][j] - before);
                low[i, j] = Math.Min(before, grid[i][j]);
            }
        }
        return best;
    }
}
