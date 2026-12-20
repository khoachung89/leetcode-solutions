public class Solution
{
    private int[,] row = new int[0, 0];
    private int[,] col = new int[0, 0];
    private int[][] g = Array.Empty<int[]>();

    public int LargestMagicSquare(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        g = grid;
        // row[i,j] = sum of grid[i][0..j-1]; col[i,j] = sum of grid[0..i-1][j]
        row = new int[m, n + 1];
        col = new int[m + 1, n];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
            {
                row[i, j + 1] = row[i, j] + grid[i][j];
                col[i + 1, j] = col[i, j] + grid[i][j];
            }
        for (int k = Math.Min(m, n); k > 1; k--) // try the largest sizes first
            for (int r = 0; r + k <= m; r++)
                for (int c = 0; c + k <= n; c++)
                    if (IsMagic(r, c, k)) return k;
        return 1; // every single cell is a magic square
    }

    private bool IsMagic(int r, int c, int k)
    {
        int target = row[r, c + k] - row[r, c];
        for (int i = r + 1; i < r + k; i++)
            if (row[i, c + k] - row[i, c] != target) return false;
        for (int j = c; j < c + k; j++)
            if (col[r + k, j] - col[r, j] != target) return false;
        int d1 = 0, d2 = 0;
        for (int t = 0; t < k; t++)
        {
            d1 += g[r + t][c + t];
            d2 += g[r + t][c + k - 1 - t];
        }
        return d1 == target && d2 == target;
    }
}
