public class Solution
{
    public int[][] ColorBorder(int[][] grid, int row, int col, int color)
    {
        int m = grid.Length, n = grid[0].Length;
        int original = grid[row][col];
        var seen = new bool[m, n];
        seen[row, col] = true;
        var stack = new Stack<(int, int)>();
        stack.Push((row, col));
        var border = new List<(int, int)>();
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        while (stack.Count > 0)
        {
            var (r, c) = stack.Pop();
            bool onBorder = false;
            for (int k = 0; k < 4; k++)
            {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] != original)
                    onBorder = true; // edge of the grid or a cell of another color
                else if (!seen[nr, nc])
                {
                    seen[nr, nc] = true;
                    stack.Push((nr, nc));
                }
            }
            if (onBorder) border.Add((r, c));
        }
        // Paint only after the search, so new colors do not confuse the neighbor checks.
        foreach (var (r, c) in border) grid[r][c] = color;
        return grid;
    }
}
