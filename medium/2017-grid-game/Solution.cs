public class Solution
{
    public long GridGame(int[][] grid)
    {
        long topRest = 0; // top row right of the turn column
        foreach (int v in grid[0]) topRest += v;
        long bottomRest = 0; // bottom row left of the turn column
        long best = long.MaxValue;
        for (int c = 0; c < grid[0].Length; c++)
        {
            topRest -= grid[0][c];
            // the second robot takes the better of the two leftover strips
            best = Math.Min(best, Math.Max(topRest, bottomRest));
            bottomRest += grid[1][c];
        }
        return best;
    }
}
