public class Solution
{
    public int[] FindDiagonalOrder(int[][] mat)
    {
        int m = mat.Length, n = mat[0].Length;
        var result = new int[m * n];
        int k = 0;
        for (int d = 0; d < m + n - 1; d++)
        {
            // cells on diagonal d have r + c == d
            if (d % 2 == 0)
            {
                // even diagonals go up: row decreasing
                for (int r = Math.Min(d, m - 1); r >= 0 && d - r < n; r--) result[k++] = mat[r][d - r];
            }
            else
            {
                // odd diagonals go down: row increasing
                for (int c = Math.Min(d, n - 1); c >= 0 && d - c < m; c--) result[k++] = mat[d - c][c];
            }
        }
        return result;
    }
}
