public class Solution
{
    public int MinimumArea(int[][] grid)
    {
        int top = grid.Length, bottom = -1, left = grid[0].Length, right = -1;
        for (int r = 0; r < grid.Length; r++)
        {
            for (int c = 0; c < grid[r].Length; c++)
            {
                if (grid[r][c] == 1)
                {
                    top = Math.Min(top, r);
                    bottom = Math.Max(bottom, r);
                    left = Math.Min(left, c);
                    right = Math.Max(right, c);
                }
            }
        }
        return (bottom - top + 1) * (right - left + 1);
    }
}
