public class Solution
{
    public int MinFlips(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        int rowCost = 0;
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n / 2; j++)
                if (grid[i][j] != grid[i][n - 1 - j]) rowCost++;
        int colCost = 0;
        for (int j = 0; j < n; j++)
            for (int i = 0; i < m / 2; i++)
                if (grid[i][j] != grid[m - 1 - i][j]) colCost++;
        return Math.Min(rowCost, colCost);
    }
}
