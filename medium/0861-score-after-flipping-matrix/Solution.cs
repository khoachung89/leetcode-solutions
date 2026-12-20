public class Solution
{
    public int MatrixScore(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        // Column 0: flip every row that starts with 0, so all m rows start with 1.
        int total = m * (1 << (n - 1));
        for (int j = 1; j < n; j++)
        {
            // A cell ends up 1 when it equals its row's first cell (the row is flipped otherwise).
            int ones = 0;
            for (int i = 0; i < m; i++) if (grid[i][j] == grid[i][0]) ones++;
            // Flip the column too if that gives more 1s.
            total += Math.Max(ones, m - ones) * (1 << (n - 1 - j));
        }
        return total;
    }
}
