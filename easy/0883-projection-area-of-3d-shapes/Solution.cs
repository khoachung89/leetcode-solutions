public class Solution
{
    public int ProjectionArea(int[][] grid)
    {
        int n = grid.Length, total = 0;
        for (int i = 0; i < n; i++)
        {
            int rowMax = 0, colMax = 0;
            for (int j = 0; j < n; j++)
            {
                if (grid[i][j] > 0) total++; // top view: every non-empty cell
                rowMax = Math.Max(rowMax, grid[i][j]); // tallest tower in row i
                colMax = Math.Max(colMax, grid[j][i]); // tallest tower in column i
            }
            total += rowMax + colMax;
        }
        return total;
    }
}
