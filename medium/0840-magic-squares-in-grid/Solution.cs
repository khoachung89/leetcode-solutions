public class Solution
{
    public int NumMagicSquaresInside(int[][] grid)
    {
        int rows = grid.Length, cols = grid[0].Length;
        int count = 0;
        for (int r = 0; r + 2 < rows; r++)
        {
            for (int c = 0; c + 2 < cols; c++)
            {
                if (IsMagic(grid, r, c)) count++;
            }
        }
        return count;
    }

    private static bool IsMagic(int[][] grid, int r, int c)
    {
        // In a 3x3 magic square of 1..9 the centre is always 5.
        if (grid[r + 1][c + 1] != 5) return false;
        var seen = new bool[10];
        for (int i = r; i < r + 3; i++)
        {
            for (int j = c; j < c + 3; j++)
            {
                int v = grid[i][j];
                if (v < 1 || v > 9 || seen[v]) return false;
                seen[v] = true;
            }
        }
        for (int k = 0; k < 3; k++)
        {
            if (grid[r + k][c] + grid[r + k][c + 1] + grid[r + k][c + 2] != 15) return false;
            if (grid[r][c + k] + grid[r + 1][c + k] + grid[r + 2][c + k] != 15) return false;
        }
        // The centre is 5, so both diagonals sum to 15 exactly when opposite corners sum to 10.
        return grid[r][c] + grid[r + 2][c + 2] == 10 && grid[r][c + 2] + grid[r + 2][c] == 10;
    }
}
