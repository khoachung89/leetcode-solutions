public class Solution
{
    public int MaxTrailingZeros(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var two = new int[m, n];
        var five = new int[m, n];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
            {
                int x = grid[i][j];
                while (x % 2 == 0) { x /= 2; two[i, j]++; }
                while (x % 5 == 0) { x /= 5; five[i, j]++; }
            }
        // row[i, j + 1] = sum of row i over columns 0..j; col[i + 1, j] = sum of column j over rows 0..i
        var row2 = new int[m, n + 1];
        var row5 = new int[m, n + 1];
        var col2 = new int[m + 1, n];
        var col5 = new int[m + 1, n];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
            {
                row2[i, j + 1] = row2[i, j] + two[i, j];
                row5[i, j + 1] = row5[i, j] + five[i, j];
                col2[i + 1, j] = col2[i, j] + two[i, j];
                col5[i + 1, j] = col5[i, j] + five[i, j];
            }
        int best = 0;
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
            {
                int[] h2 = { row2[i, j + 1], row2[i, n] - row2[i, j] };
                int[] h5 = { row5[i, j + 1], row5[i, n] - row5[i, j] };
                int[] v2 = { col2[i, j], col2[m, j] - col2[i + 1, j] };
                int[] v5 = { col5[i, j], col5[m, j] - col5[i + 1, j] };
                for (int a = 0; a < 2; a++)
                    for (int b = 0; b < 2; b++)
                        best = Math.Max(best, Math.Min(h2[a] + v2[b], h5[a] + v5[b]));
            }
        return best;
    }
}
