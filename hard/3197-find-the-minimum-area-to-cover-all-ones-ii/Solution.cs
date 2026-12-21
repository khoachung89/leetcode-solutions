public class Solution
{
    private int[][] g = Array.Empty<int[]>();
    private int n, m;

    public int MinimumSum(int[][] grid)
    {
        g = grid;
        n = grid.Length;
        m = grid[0].Length;
        int best = int.MaxValue;
        // three horizontal strips / three vertical strips
        for (int i = 1; i < n; i++)
            for (int j = i + 1; j < n; j++)
                best = Math.Min(best, Area(0, i, 0, m) + Area(i, j, 0, m) + Area(j, n, 0, m));
        for (int i = 1; i < m; i++)
            for (int j = i + 1; j < m; j++)
                best = Math.Min(best, Area(0, n, 0, i) + Area(0, n, i, j) + Area(0, n, j, m));
        // one full strip on one side, the other side split in two
        for (int i = 1; i < n; i++)
        {
            for (int j = 1; j < m; j++)
            {
                best = Math.Min(best, Area(0, i, 0, m) + Area(i, n, 0, j) + Area(i, n, j, m)); // top whole
                best = Math.Min(best, Area(i, n, 0, m) + Area(0, i, 0, j) + Area(0, i, j, m)); // bottom whole
                best = Math.Min(best, Area(0, n, 0, j) + Area(0, i, j, m) + Area(i, n, j, m)); // left whole
                best = Math.Min(best, Area(0, n, j, m) + Area(0, i, 0, j) + Area(i, n, 0, j)); // right whole
            }
        }
        return best;
    }

    // bounding-box area of the ones in rows [r0, r1) and columns [c0, c1); 0 if none
    private int Area(int r0, int r1, int c0, int c1)
    {
        int top = n, bottom = -1, left = m, right = -1;
        for (int r = r0; r < r1; r++)
        {
            for (int c = c0; c < c1; c++)
            {
                if (g[r][c] == 1)
                {
                    top = Math.Min(top, r);
                    bottom = Math.Max(bottom, r);
                    left = Math.Min(left, c);
                    right = Math.Max(right, c);
                }
            }
        }
        return bottom < 0 ? 0 : (bottom - top + 1) * (right - left + 1);
    }
}
