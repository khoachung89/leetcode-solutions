public class Solution
{
    public long NumberOfRightTriangles(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var rowOnes = new long[m];
        var colOnes = new long[n];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
            {
                rowOnes[i] += grid[i][j];
                colOnes[j] += grid[i][j];
            }
        long total = 0;
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                // this cell is the right-angle corner: one other 1 in its row, one in its column
                if (grid[i][j] == 1) total += (rowOnes[i] - 1) * (colOnes[j] - 1);
        return total;
    }
}
