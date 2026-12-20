public class Solution
{
    public int SurfaceArea(int[][] grid)
    {
        int n = grid.Length;
        int area = 0;
        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < n; j++)
            {
                int v = grid[i][j];
                if (v > 0) area += 4 * v + 2; // a tower alone: four sides plus top and bottom
                // Faces glued to the neighbour below / to the right are hidden on both towers.
                if (i + 1 < n) area -= 2 * Math.Min(v, grid[i + 1][j]);
                if (j + 1 < n) area -= 2 * Math.Min(v, grid[i][j + 1]);
            }
        }
        return area;
    }
}
