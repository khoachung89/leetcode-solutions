public class Solution
{
    public int[][] UpdateMatrix(int[][] mat)
    {
        int m = mat.Length, n = mat[0].Length;
        var dist = new int[m][];
        var queue = new Queue<(int r, int c)>();
        // Multi-source BFS: every 0 is a source at distance 0.
        for (int r = 0; r < m; r++)
        {
            dist[r] = new int[n];
            for (int c = 0; c < n; c++)
            {
                if (mat[r][c] == 0) queue.Enqueue((r, c));
                else dist[r][c] = -1;
            }
        }
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        while (queue.Count > 0)
        {
            var (r, c) = queue.Dequeue();
            for (int d = 0; d < 4; d++)
            {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && dist[nr][nc] == -1)
                {
                    dist[nr][nc] = dist[r][c] + 1; // first visit = shortest distance
                    queue.Enqueue((nr, nc));
                }
            }
        }
        return dist;
    }
}
