public class Solution
{
    private static readonly int[] Dx = { 1, -1, 0, 0 };
    private static readonly int[] Dy = { 0, 0, 1, -1 };

    public int MaxAreaOfIsland(int[][] grid)
    {
        int rows = grid.Length, cols = grid[0].Length;
        int best = 0;
        var stack = new Stack<(int, int)>();
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
            {
                if (grid[r][c] != 1) continue;
                // Flood fill this island with an explicit stack, sinking cells as we go.
                grid[r][c] = 0;
                stack.Push((r, c));
                int area = 0;
                while (stack.Count > 0)
                {
                    var (x, y) = stack.Pop();
                    area++;
                    for (int d = 0; d < 4; d++)
                    {
                        int nx = x + Dx[d], ny = y + Dy[d];
                        if (nx >= 0 && nx < rows && ny >= 0 && ny < cols && grid[nx][ny] == 1)
                        {
                            grid[nx][ny] = 0; // mark when pushed, so no cell is counted twice
                            stack.Push((nx, ny));
                        }
                    }
                }
                best = Math.Max(best, area);
            }
        return best;
    }
}
