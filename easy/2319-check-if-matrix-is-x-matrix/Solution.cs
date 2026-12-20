public class Solution
{
    public bool CheckXMatrix(int[][] grid)
    {
        int n = grid.Length;
        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < n; j++)
            {
                bool onDiagonal = i == j || i + j == n - 1;
                // diagonal cells must be non-zero, every other cell zero
                if (onDiagonal == (grid[i][j] == 0)) return false;
            }
        }
        return true;
    }
}
