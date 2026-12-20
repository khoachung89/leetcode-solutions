public class Solution
{
    private int[] parent = Array.Empty<int>();
    private int[] size = Array.Empty<int>();
    private int[][] g = Array.Empty<int[]>();
    private int rows, cols, roof;

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }

    private void Union(int a, int b)
    {
        int ra = Find(a), rb = Find(b);
        if (ra == rb) return;
        if (size[ra] < size[rb]) (ra, rb) = (rb, ra);
        parent[rb] = ra;
        size[ra] += size[rb];
    }

    private static readonly int[][] Dirs = { new[] { 1, 0 }, new[] { -1, 0 }, new[] { 0, 1 }, new[] { 0, -1 } };

    private void Connect(int r, int c)
    {
        int idx = r * cols + c;
        if (r == 0) Union(idx, roof);
        foreach (var d in Dirs)
        {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr][nc] == 1) Union(idx, nr * cols + nc);
        }
    }

    public int[] HitBricks(int[][] grid, int[][] hits)
    {
        rows = grid.Length;
        cols = grid[0].Length;
        roof = rows * cols; // virtual node every top-row brick hangs from
        parent = new int[roof + 1];
        size = new int[roof + 1];
        for (int i = 0; i <= roof; i++) { parent[i] = i; size[i] = 1; }

        g = grid.Select(row => (int[])row.Clone()).ToArray();
        foreach (var h in hits) g[h[0]][h[1]] = 0; // remove every hit brick first
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                if (g[r][c] == 1) Connect(r, c);

        var result = new int[hits.Length];
        // Put the bricks back in reverse order; the roof component's growth is what fell.
        for (int i = hits.Length - 1; i >= 0; i--)
        {
            int r = hits[i][0], c = hits[i][1];
            if (grid[r][c] == 0) continue; // the hit struck empty space
            int before = size[Find(roof)];
            g[r][c] = 1;
            Connect(r, c);
            int after = size[Find(roof)];
            result[i] = Math.Max(0, after - before - 1); // minus the restored brick itself
        }
        return result;
    }
}
