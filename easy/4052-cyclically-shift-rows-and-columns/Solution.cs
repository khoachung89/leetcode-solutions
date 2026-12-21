public class Solution
{
    public int[][] CyclicShift(int n, int[][] grid, int[] rowShift, int[] colShift)
    {
        // Left shift of row i by k: the new cell (i, j) holds the old cell (i, (j + k) % n).
        var rows = new int[n][];
        for (int i = 0; i < n; i++)
        {
            rows[i] = new int[n];
            for (int j = 0; j < n; j++) rows[i][j] = grid[i][(j + rowShift[i]) % n];
        }
        // Upward shift of column j by k: the new cell (i, j) holds the old cell ((i + k) % n, j).
        var result = new int[n][];
        for (int i = 0; i < n; i++)
        {
            result[i] = new int[n];
            for (int j = 0; j < n; j++) result[i][j] = rows[(i + colShift[j]) % n][j];
        }
        return result;
    }
}
