public class Solution
{
    public int NumIslands(char[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };
        int islands = 0;
        for (int r = 0; r < m; r++)
        {
            for (int c = 0; c < n; c++)
            {
                if (grid[r][c] != '1') continue;
                islands++; // a land cell not yet sunk starts a new island
                // Sink the whole island so its cells are not counted again.
                grid[r][c] = '0';
                var stack = new Stack<(int, int)>();
                stack.Push((r, c));
                while (stack.Count > 0)
                {
                    var (i, j) = stack.Pop();
                    for (int k = 0; k < 4; k++)
                    {
                        int x = i + dr[k], y = j + dc[k];
                        if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y] == '1')
                        {
                            grid[x][y] = '0';
                            stack.Push((x, y));
                        }
                    }
                }
            }
        }
        return islands;
    }
}
