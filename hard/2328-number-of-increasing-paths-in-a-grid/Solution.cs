public class Solution
{
    public int CountPaths(int[][] grid)
    {
        const int MOD = 1_000_000_007;
        int m = grid.Length, n = grid[0].Length;
        var paths = new int[m * n]; // paths ending at each cell (index r * n + c)
        var order = new int[m * n];
        var keys = new int[m * n];
        for (int i = 0; i < m * n; i++) { order[i] = i; keys[i] = grid[i / n][i % n]; paths[i] = 1; }
        Array.Sort(keys, order); // cells by increasing value
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        long total = 0;
        foreach (int id in order)
        {
            int r = id / n, c = id % n, v = grid[r][c];
            for (int k = 0; k < 4; k++)
            {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] < v)
                    paths[id] = (paths[id] + paths[nr * n + nc]) % MOD;
            }
            total = (total + paths[id]) % MOD;
        }
        return (int)total;
    }
}
