public class Solution
{
    public int MinimumOperations(int[][] grid)
    {
        int ops = 0;
        for (int c = 0; c < grid[0].Length; c++)
        {
            int prev = grid[0][c];
            for (int r = 1; r < grid.Length; r++)
            {
                int need = Math.Max(grid[r][c], prev + 1); // smallest legal value for this cell
                ops += need - grid[r][c];
                prev = need;
            }
        }
        return ops;
    }
}
