public class Solution
{
    private int[][] g = null!;
    private int m, n, timer;
    private int[] disc = null!, low = null!;
    private bool found; // an articulation point exists
    private static readonly int[] DR = { 1, -1, 0, 0 };
    private static readonly int[] DC = { 0, 0, 1, -1 };

    public int MinDays(int[][] grid)
    {
        g = grid;
        m = grid.Length;
        n = grid[0].Length;
        int landCount = 0, start = -1;
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                if (grid[r][c] == 1)
                {
                    landCount++;
                    if (start < 0) start = r * n + c;
                }
        if (landCount == 0) return 0;
        disc = new int[m * n];
        low = new int[m * n];
        Array.Fill(disc, -1);
        timer = 0;
        found = false;
        Dfs(start / n, start % n, -1);
        if (timer != landCount) return 0; // already more than one island
        if (landCount == 1) return 1;
        return found ? 1 : 2;
    }

    private void Dfs(int r, int c, int parent)
    {
        int id = r * n + c;
        disc[id] = low[id] = timer++;
        int children = 0;
        for (int k = 0; k < 4; k++)
        {
            int nr = r + DR[k], nc = c + DC[k];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n || g[nr][nc] == 0) continue;
            int nid = nr * n + nc;
            if (nid == parent) continue;
            if (disc[nid] == -1)
            {
                children++;
                Dfs(nr, nc, id);
                low[id] = Math.Min(low[id], low[nid]);
                if (parent != -1 && low[nid] >= disc[id]) found = true;
            }
            else
            {
                low[id] = Math.Min(low[id], disc[nid]);
            }
        }
        if (parent == -1 && children > 1) found = true;
    }
}
