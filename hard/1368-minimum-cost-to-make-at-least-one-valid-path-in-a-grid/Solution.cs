public class Solution
{
    public int MinCost(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        // Sign k (1..4) points along dirs[k - 1]: right, left, down, up.
        int[] dr = { 0, 0, 1, -1 }, dc = { 1, -1, 0, 0 };
        var dist = new int[m, n];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++) dist[i, j] = int.MaxValue;
        dist[0, 0] = 0;
        var dq = new LinkedList<(int r, int c)>();
        dq.AddLast((0, 0));
        // 0-1 BFS: following the sign costs 0 (push front), changing it costs 1 (push back).
        while (dq.Count > 0)
        {
            var (r, c) = dq.First.Value;
            dq.RemoveFirst();
            int d = dist[r, c];
            if (r == m - 1 && c == n - 1) return d;
            for (int k = 0; k < 4; k++)
            {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                int w = grid[r][c] == k + 1 ? 0 : 1;
                if (d + w < dist[nr, nc])
                {
                    dist[nr, nc] = d + w;
                    if (w == 0) dq.AddFirst((nr, nc));
                    else dq.AddLast((nr, nc));
                }
            }
        }
        return dist[m - 1, n - 1];
    }
}
