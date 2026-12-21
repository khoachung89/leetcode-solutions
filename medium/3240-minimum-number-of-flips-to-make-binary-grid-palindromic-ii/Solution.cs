public class Solution
{
    public int MinFlips(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        int flips = 0;
        // Groups of four mirror cells: all 0 or all 1.
        for (int i = 0; i < m / 2; i++)
        {
            for (int j = 0; j < n / 2; j++)
            {
                int ones = grid[i][j] + grid[i][n - 1 - j] + grid[m - 1 - i][j] + grid[m - 1 - i][n - 1 - j];
                flips += Math.Min(ones, 4 - ones);
            }
        }
        // The centre cell must be 0.
        if (m % 2 == 1 && n % 2 == 1) flips += grid[m / 2][n / 2];
        int diff = 0, onesSame = 0;
        if (m % 2 == 1)
        {
            var row = grid[m / 2];
            for (int j = 0; j < n / 2; j++)
            {
                int a = row[j], b = row[n - 1 - j];
                if (a != b) diff++;
                else if (a == 1) onesSame += 2;
            }
        }
        if (n % 2 == 1)
        {
            int c = n / 2;
            for (int i = 0; i < m / 2; i++)
            {
                int a = grid[i][c], b = grid[m - 1 - i][c];
                if (a != b) diff++;
                else if (a == 1) onesSame += 2;
            }
        }
        if (diff > 0) flips += diff;
        else if (onesSame % 4 == 2) flips += 2;
        return flips;
    }
}
