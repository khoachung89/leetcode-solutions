public class Solution
{
    public int MinimumOperationsToWriteY(int[][] grid)
    {
        int n = grid.Length, mid = n / 2;
        var inY = new int[3];
        var outY = new int[3];
        for (int r = 0; r < n; r++)
        {
            for (int c = 0; c < n; c++)
            {
                bool onY = (r <= mid && (c == r || c == n - 1 - r)) || (r >= mid && c == mid);
                if (onY) inY[grid[r][c]]++;
                else outY[grid[r][c]]++;
            }
        }
        int yCells = inY.Sum(), otherCells = outY.Sum();
        int best = n * n;
        for (int a = 0; a < 3; a++)
            for (int b = 0; b < 3; b++)
                if (a != b) best = Math.Min(best, yCells - inY[a] + otherCells - outY[b]);
        return best;
    }
}
