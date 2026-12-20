public class Solution
{
    private const int INF = 1_000_000_000;

    public int MaximumMinutes(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var fireSources = new List<(int, int)>();
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                if (grid[r][c] == 1) fireSources.Add((r, c));
        var fire = Bfs(grid, fireSources);
        var me = Bfs(grid, new List<(int, int)> { (0, 0) });
        int er = m - 1, ec = n - 1;
        if (me[er, ec] == INF) return -1;
        if (fire[er, ec] == INF) return INF;
        int slack = fire[er, ec] - me[er, ec];
        if (slack < 0) return -1;
        // Arriving together with the fire is allowed only on the safehouse itself.
        foreach (var (r, c) in new[] { (er - 1, ec), (er, ec - 1) })
        {
            if (me[r, c] != INF && fire[r, c] - me[r, c] > slack) return slack;
        }
        return slack - 1;
    }

    // Earliest minute each grass cell is reached; walls are never entered.
    private static int[,] Bfs(int[][] grid, List<(int, int)> sources)
    {
        int m = grid.Length, n = grid[0].Length;
        var dist = new int[m, n];
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                dist[r, c] = INF;
        var queue = new Queue<(int, int)>();
        foreach (var (r, c) in sources)
        {
            dist[r, c] = 0;
            queue.Enqueue((r, c));
        }
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        while (queue.Count > 0)
        {
            var (r, c) = queue.Dequeue();
            for (int d = 0; d < 4; d++)
            {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 0 && dist[nr, nc] == INF)
                {
                    dist[nr, nc] = dist[r, c] + 1;
                    queue.Enqueue((nr, nc));
                }
            }
        }
        return dist;
    }
}
