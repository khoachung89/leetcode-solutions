public class Solution
{
    public int MaxDistance(int[][] grid)
    {
        int n = grid.Length;
        var dist = new int[n, n];
        var queue = new Queue<(int r, int c)>();
        // Multi-source BFS: every land cell starts at distance 0.
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++)
            {
                if (grid[r][c] == 1)
                {
                    dist[r, c] = 0;
                    queue.Enqueue((r, c));
                }
                else dist[r, c] = -1;
            }
        if (queue.Count == 0 || queue.Count == n * n) return -1; // no land, or no water
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        int best = 0;
        while (queue.Count > 0)
        {
            var (r, c) = queue.Dequeue();
            for (int d = 0; d < 4; d++)
            {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < n && nc >= 0 && nc < n && dist[nr, nc] == -1)
                {
                    dist[nr, nc] = dist[r, c] + 1;
                    best = dist[nr, nc]; // BFS reaches cells in non-decreasing distance
                    queue.Enqueue((nr, nc));
                }
            }
        }
        return best;
    }
}
