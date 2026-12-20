public class Solution
{
    public int ShortestPathBinaryMatrix(int[][] grid)
    {
        int n = grid.Length;
        if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) return -1;
        grid[0][0] = 1; // mark visited by blocking the cell
        var queue = new Queue<(int r, int c, int d)>(); // row, col, cells on the path so far
        queue.Enqueue((0, 0, 1));
        while (queue.Count > 0)
        {
            var (r, c, d) = queue.Dequeue();
            if (r == n - 1 && c == n - 1) return d;
            for (int dr = -1; dr <= 1; dr++)
            {
                for (int dc = -1; dc <= 1; dc++)
                {
                    int nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 0)
                    {
                        grid[nr][nc] = 1;
                        queue.Enqueue((nr, nc, d + 1));
                    }
                }
            }
        }
        return -1;
    }
}
