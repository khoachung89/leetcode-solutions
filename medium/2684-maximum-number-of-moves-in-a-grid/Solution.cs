public class Solution
{
    public int MaxMoves(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var reach = new bool[m]; // cells of the current column that some path can reach
        Array.Fill(reach, true);
        for (int c = 1; c < n; c++)
        {
            var next = new bool[m];
            bool any = false;
            for (int r = 0; r < m; r++)
            {
                for (int pr = r - 1; pr <= r + 1; pr++)
                {
                    if (pr >= 0 && pr < m && reach[pr] && grid[pr][c - 1] < grid[r][c])
                    {
                        next[r] = true;
                        any = true;
                        break;
                    }
                }
            }
            if (!any) return c - 1;
            reach = next;
        }
        return n - 1;
    }
}
