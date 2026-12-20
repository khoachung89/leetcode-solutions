public class Solution
{
    public int[][] OnesMinusZeros(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var rowOnes = new int[m];
        var colOnes = new int[n];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
            {
                rowOnes[i] += grid[i][j];
                colOnes[j] += grid[i][j];
            }
        // onesRow + onesCol - (n - onesRow) - (m - onesCol)
        var diff = new int[m][];
        for (int i = 0; i < m; i++)
        {
            diff[i] = new int[n];
            for (int j = 0; j < n; j++) diff[i][j] = 2 * rowOnes[i] + 2 * colOnes[j] - m - n;
        }
        return diff;
    }
}
