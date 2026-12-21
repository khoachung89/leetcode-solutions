public class Solution
{
    public int[][] ColorGrid(int n, int m, int[][] sources)
    {
        var grid = new int[n][];
        for (int r = 0; r < n; r++) grid[r] = new int[m];
        var queue = new Queue<(int r, int c)>();
        // Seeds in decreasing colour: inside every BFS level the cells then stay
        // ordered by decreasing colour, so the first colour to reach a cell is the largest.
        foreach (var s in sources.OrderByDescending(s => s[2]))
        {
            grid[s[0]][s[1]] = s[2];
            queue.Enqueue((s[0], s[1]));
        }
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };
        while (queue.Count > 0)
        {
            var (r, c) = queue.Dequeue();
            for (int d = 0; d < 4; d++)
            {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr][nc] == 0)
                {
                    grid[nr][nc] = grid[r][c];
                    queue.Enqueue((nr, nc));
                }
            }
        }
        return grid;
    }
}
