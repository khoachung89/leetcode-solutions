public class Solution
{
    public bool CanPartitionGrid(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var rowSum = new long[m];
        var colSum = new long[n];
        long total = 0;
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
            {
                rowSum[i] += grid[i][j];
                colSum[j] += grid[i][j];
                total += grid[i][j];
            }
        if (total % 2 != 0) return false;
        long half = total / 2, acc = 0;
        for (int i = 0; i < m - 1; i++) // horizontal cut below row i
        {
            acc += rowSum[i];
            if (acc == half) return true;
        }
        acc = 0;
        for (int j = 0; j < n - 1; j++) // vertical cut right of column j
        {
            acc += colSum[j];
            if (acc == half) return true;
        }
        return false;
    }
}
