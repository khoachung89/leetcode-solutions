public class Solution
{
    public int NumEnclaves(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var seen = new bool[m, n];
        var stack = new Stack<(int r, int c)>();
        // Start from every land cell on the border: those can walk off the grid.
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                if ((r == 0 || r == m - 1 || c == 0 || c == n - 1) && grid[r][c] == 1)
                {
                    seen[r, c] = true;
                    stack.Push((r, c));
                }
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        while (stack.Count > 0)
        {
            var (r, c) = stack.Pop();
            for (int d = 0; d < 4; d++)
            {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1 && !seen[nr, nc])
                {
                    seen[nr, nc] = true;
                    stack.Push((nr, nc));
                }
            }
        }
        // Land that no border cell reached is trapped.
        int count = 0;
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                if (grid[r][c] == 1 && !seen[r, c]) count++;
        return count;
    }
}
