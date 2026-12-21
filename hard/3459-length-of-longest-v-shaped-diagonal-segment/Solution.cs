public class Solution
{
    // Diagonal directions in clockwise order: down-right, down-left, up-left, up-right.
    private static readonly int[][] Dirs = { new[] { 1, 1 }, new[] { 1, -1 }, new[] { -1, -1 }, new[] { -1, 1 } };

    public int LenOfVDiagonal(int[][] grid)
    {
        int n = grid.Length, m = grid[0].Length;
        bool Inside(int x, int y) => x >= 0 && x < n && y >= 0 && y < m;

        // straight[d][i, j]: length of the 2,0,2,0... run from (i, j) going in direction d.
        var straight = new int[4][,];
        for (int d = 0; d < 4; d++)
        {
            int di = Dirs[d][0], dj = Dirs[d][1];
            var f = new int[n, m];
            for (int r = 0; r < n; r++)
            {
                int i = di == 1 ? n - 1 - r : r;
                for (int c = 0; c < m; c++)
                {
                    int j = dj == 1 ? m - 1 - c : c;
                    int v = grid[i][j];
                    if (v == 1) continue;
                    f[i, j] = 1;
                    int x = i + di, y = j + dj;
                    if (Inside(x, y) && grid[x][y] == 2 - v) f[i, j] += f[x, y];
                }
            }
            straight[d] = f;
        }

        // bent[d][i, j]: same, but one clockwise turn is still allowed.
        var bent = new int[4][,];
        for (int d = 0; d < 4; d++)
        {
            int di = Dirs[d][0], dj = Dirs[d][1];
            int t = (d + 1) % 4;
            int ti = Dirs[t][0], tj = Dirs[t][1];
            var f = new int[n, m];
            for (int r = 0; r < n; r++)
            {
                int i = di == 1 ? n - 1 - r : r;
                for (int c = 0; c < m; c++)
                {
                    int j = dj == 1 ? m - 1 - c : c;
                    int v = grid[i][j];
                    if (v == 1) continue;
                    int best = 0;
                    int x = i + di, y = j + dj;
                    if (Inside(x, y) && grid[x][y] == 2 - v) best = f[x, y];
                    x = i + ti; y = j + tj;
                    if (Inside(x, y) && grid[x][y] == 2 - v) best = Math.Max(best, straight[t][x, y]);
                    f[i, j] = 1 + best;
                }
            }
            bent[d] = f;
        }

        int ans = 0;
        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < m; j++)
            {
                if (grid[i][j] != 1) continue;
                ans = Math.Max(ans, 1);
                for (int d = 0; d < 4; d++)
                {
                    int x = i + Dirs[d][0], y = j + Dirs[d][1];
                    if (Inside(x, y) && grid[x][y] == 2) ans = Math.Max(ans, 1 + bent[d][x, y]);
                }
            }
        }
        return ans;
    }
}
