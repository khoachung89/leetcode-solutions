public class Solution
{
    public bool CheckValidGrid(int[][] grid)
    {
        if (grid[0][0] != 0) return false;
        int n = grid.Length;
        var row = new int[n * n];
        var col = new int[n * n];
        for (int r = 0; r < n; r++)
        {
            for (int c = 0; c < n; c++)
            {
                row[grid[r][c]] = r;
                col[grid[r][c]] = c;
            }
        }
        for (int k = 1; k < n * n; k++)
        {
            int dr = Math.Abs(row[k] - row[k - 1]);
            int dc = Math.Abs(col[k] - col[k - 1]);
            if (dr * dc != 2) return false;
        }
        return true;
    }
}
