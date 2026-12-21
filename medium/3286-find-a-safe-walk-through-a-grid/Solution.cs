public class Solution
{
    public bool FindSafeWalk(IList<IList<int>> grid, int health)
    {
        // 0-1 BFS: entering a cell costs grid value (0 or 1); find the cheapest path cost
        int m = grid.Count, n = grid[0].Count;
        var dist = new int[m, n];
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                dist[r, c] = int.MaxValue;
        dist[0, 0] = grid[0][0];
        var dq = new LinkedList<(int, int)>();
        dq.AddLast((0, 0));
        int[] dirs = { 1, 0, -1, 0, 1 };
        while (dq.Count > 0)
        {
            var (r, c) = dq.First!.Value;
            dq.RemoveFirst();
            for (int k = 0; k < 4; k++)
            {
                int nr = r + dirs[k], nc = c + dirs[k + 1];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                int nd = dist[r, c] + grid[nr][nc];
                if (nd < dist[nr, nc])
                {
                    dist[nr, nc] = nd;
                    if (grid[nr][nc] == 0) dq.AddFirst((nr, nc));
                    else dq.AddLast((nr, nc));
                }
            }
        }
        // health must stay at least 1 after losing one point per unsafe cell
        return dist[m - 1, n - 1] < health;
    }
}
