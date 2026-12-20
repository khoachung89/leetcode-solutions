public class Solution
{
    public int IslandPerimeter(int[][] grid)
    {
        int perimeter = 0;
        for (int r = 0; r < grid.Length; r++)
        {
            for (int c = 0; c < grid[r].Length; c++)
            {
                if (grid[r][c] != 1) continue;
                perimeter += 4;
                // A shared edge with the cell above or to the left hides one side of each cell.
                if (r > 0 && grid[r - 1][c] == 1) perimeter -= 2;
                if (c > 0 && grid[r][c - 1] == 1) perimeter -= 2;
            }
        }
        return perimeter;
    }
}
