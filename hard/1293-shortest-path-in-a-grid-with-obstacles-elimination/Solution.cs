public class Solution
{
    public int ShortestPath(int[][] grid, int k)
    {
        int m = grid.Length, n = grid[0].Length;
        // With enough eliminations the plain Manhattan path is always possible.
        if (k >= m + n - 2) return m + n - 2;
        // best[r, c] = most eliminations left with which (r, c) has been reached so far.
        var best = new int[m, n];
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                best[r, c] = -1;
        best[0, 0] = k;
        var queue = new Queue<(int r, int c, int left)>();
        queue.Enqueue((0, 0, k));
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };
        int steps = 0;
        while (queue.Count > 0)
        {
            for (int size = queue.Count; size > 0; size--)
            {
                var (r, c, left) = queue.Dequeue();
                if (r == m - 1 && c == n - 1) return steps;
                for (int d = 0; d < 4; d++)
                {
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                    int nleft = left - grid[nr][nc];
                    // Arriving later with no more eliminations left than before is useless.
                    if (nleft > best[nr, nc])
                    {
                        best[nr, nc] = nleft;
                        queue.Enqueue((nr, nc, nleft));
                    }
                }
            }
            steps++;
        }
        return -1;
    }
}
