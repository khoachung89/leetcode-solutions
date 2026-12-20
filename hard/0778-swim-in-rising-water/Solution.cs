public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }

    public int SwimInWater(int[][] grid)
    {
        // The elevations are a permutation of 0..n*n-1. Flood the cells in order of
        // elevation and join each with its already-flooded neighbours (union-find).
        // The first time the corners share a component is the answer.
        int n = grid.Length;
        int cells = n * n;
        var pos = new int[cells]; // elevation -> flattened cell index
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++)
                pos[grid[r][c]] = r * n + c;
        parent = new int[cells];
        for (int i = 0; i < cells; i++) parent[i] = i;
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };
        for (int t = 0; t < cells; t++)
        {
            int idx = pos[t];
            int row = idx / n, col = idx % n;
            for (int d = 0; d < 4; d++)
            {
                int nr = row + dr[d], nc = col + dc[d];
                if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] <= t)
                    parent[Find(nr * n + nc)] = Find(idx);
            }
            if (Find(0) == Find(cells - 1)) return t;
        }
        return cells - 1;
    }
}
