public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int a)
    {
        while (parent[a] != a)
        {
            parent[a] = parent[parent[a]];
            a = parent[a];
        }
        return a;
    }

    public int MaximumSafenessFactor(IList<IList<int>> grid)
    {
        int n = grid.Count;
        if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) return 0;
        int total = n * n;
        // 1. Multi-source BFS: distance from every cell to the nearest thief.
        var dist = new int[total];
        Array.Fill(dist, -1);
        var queue = new int[total];
        int head = 0, tail = 0;
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++)
                if (grid[r][c] == 1)
                {
                    dist[r * n + c] = 0;
                    queue[tail++] = r * n + c;
                }
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };
        while (head < tail)
        {
            int cell = queue[head++];
            int r = cell / n, c = cell % n;
            for (int k = 0; k < 4; k++)
            {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr >= 0 && nr < n && nc >= 0 && nc < n && dist[nr * n + nc] < 0)
                {
                    dist[nr * n + nc] = dist[cell] + 1;
                    queue[tail++] = nr * n + nc;
                }
            }
        }
        // 2. Bucket cells by distance.
        var buckets = new List<int>[2 * n];
        for (int d = 0; d < 2 * n; d++) buckets[d] = new List<int>();
        for (int cell = 0; cell < total; cell++) buckets[dist[cell]].Add(cell);
        // 3. Open cells from the safest down; stop once start and end are connected.
        parent = new int[total];
        for (int i = 0; i < total; i++) parent[i] = i;
        var opened = new bool[total];
        for (int d = 2 * n - 1; d >= 0; d--)
        {
            foreach (int cell in buckets[d])
            {
                opened[cell] = true;
                int r = cell / n, c = cell % n;
                for (int k = 0; k < 4; k++)
                {
                    int nr = r + dr[k], nc = c + dc[k];
                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && opened[nr * n + nc])
                        parent[Find(cell)] = Find(nr * n + nc);
                }
            }
            if (opened[0] && opened[total - 1] && Find(0) == Find(total - 1)) return d;
        }
        return 0;
    }
}
