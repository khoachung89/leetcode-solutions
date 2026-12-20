public class Solution
{
    public int MinPushBox(char[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        int cells = m * n;
        int player = 0, box = 0, target = 0;
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
            {
                if (grid[r][c] == 'S') player = r * n + c;
                else if (grid[r][c] == 'B') box = r * n + c;
                else if (grid[r][c] == 'T') target = r * n + c;
            }
        bool Free(int r, int c) => r >= 0 && r < m && c >= 0 && c < n && grid[r][c] != '#';
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };

        // A state is (box cell, player cell), encoded as box * cells + player.
        // Walking costs 0 pushes and pushing costs 1, so we run a BFS layer by layer:
        // `layer` holds the states reachable with `pushes` pushes and grows while the
        // player walks; pushes go into the next layer.
        var seen = new bool[cells * cells];
        var layer = new List<int> { box * cells + player };
        int pushes = 0;
        while (layer.Count > 0)
        {
            var nextLayer = new List<int>();
            for (int i = 0; i < layer.Count; i++)
            {
                int state = layer[i];
                if (seen[state]) continue;
                seen[state] = true;
                int b = state / cells, p = state % cells;
                if (b == target) return pushes;
                int pr = p / n, pc = p % n;
                for (int k = 0; k < 4; k++)
                {
                    int r = pr + dr[k], c = pc + dc[k];
                    if (!Free(r, c)) continue;
                    int q = r * n + c;
                    if (q == b)
                    {
                        // The player walks into the box: push it one cell further.
                        if (Free(r + dr[k], c + dc[k]))
                        {
                            int nb = (r + dr[k]) * n + (c + dc[k]);
                            if (!seen[nb * cells + q]) nextLayer.Add(nb * cells + q);
                        }
                    }
                    else if (!seen[b * cells + q])
                    {
                        layer.Add(b * cells + q);
                    }
                }
            }
            layer = nextLayer;
            pushes++;
        }
        return -1;
    }
}
