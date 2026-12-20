public class Solution
{
    private static readonly int[] Dr = { 1, -1, 0, 0 };
    private static readonly int[] Dc = { 0, 0, 1, -1 };

    public int ClosedIsland(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        // 1. Islands touching the border are not closed: remove them first.
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                if ((i == 0 || i == m - 1 || j == 0 || j == n - 1) && grid[i][j] == 0)
                    Sink(grid, i, j);
        // 2. Every land region left is closed.
        int count = 0;
        for (int i = 1; i < m - 1; i++)
            for (int j = 1; j < n - 1; j++)
                if (grid[i][j] == 0)
                {
                    count++;
                    Sink(grid, i, j);
                }
        return count;
    }

    // Turn the whole land region containing (r, c) into water.
    private static void Sink(int[][] grid, int r, int c)
    {
        int m = grid.Length, n = grid[0].Length;
        var stack = new Stack<(int, int)>();
        grid[r][c] = 1;
        stack.Push((r, c));
        while (stack.Count > 0)
        {
            var (i, j) = stack.Pop();
            for (int k = 0; k < 4; k++)
            {
                int x = i + Dr[k], y = j + Dc[k];
                if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y] == 0)
                {
                    grid[x][y] = 1;
                    stack.Push((x, y));
                }
            }
        }
    }
}
