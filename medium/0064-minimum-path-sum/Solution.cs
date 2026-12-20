public class Solution
{
    public int MinPathSum(int[][] grid)
    {
        int cols = grid[0].Length;
        // best[j] = cheapest cost to reach column j of the current row.
        var best = new int[cols];
        for (int i = 0; i < grid.Length; i++)
        {
            int[] row = grid[i];
            for (int j = 0; j < cols; j++)
            {
                if (i == 0 && j == 0) best[j] = row[j];
                else if (i == 0) best[j] = best[j - 1] + row[j]; // first row: only from the left
                else if (j == 0) best[j] = best[j] + row[j]; // first column: only from above
                else best[j] = Math.Min(best[j], best[j - 1]) + row[j];
            }
        }
        return best[cols - 1];
    }
}
