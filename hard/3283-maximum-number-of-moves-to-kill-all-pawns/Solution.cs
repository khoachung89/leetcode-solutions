public class Solution
{
    private static readonly int[] Dx = { 1, 2, 2, 1, -1, -2, -2, -1 };
    private static readonly int[] Dy = { 2, 1, -1, -2, -2, -1, 1, 2 };

    public int MaxMoves(int kx, int ky, int[][] positions)
    {
        int n = positions.Length;
        var px = new int[n + 1];
        var py = new int[n + 1];
        for (int i = 0; i < n; i++) { px[i] = positions[i][0]; py[i] = positions[i][1]; }
        px[n] = kx; py[n] = ky; // index n is the knight's start

        // knight distances between every pair of points, one BFS per point
        var dist = new int[n + 1, n + 1];
        var d = new int[50, 50];
        var queue = new Queue<(int, int)>();
        for (int s = 0; s <= n; s++)
        {
            for (int x = 0; x < 50; x++)
                for (int y = 0; y < 50; y++)
                    d[x, y] = -1;
            d[px[s], py[s]] = 0;
            queue.Enqueue((px[s], py[s]));
            while (queue.Count > 0)
            {
                var (x, y) = queue.Dequeue();
                for (int k = 0; k < 8; k++)
                {
                    int nx = x + Dx[k], ny = y + Dy[k];
                    if (nx >= 0 && nx < 50 && ny >= 0 && ny < 50 && d[nx, ny] < 0)
                    {
                        d[nx, ny] = d[x, y] + 1;
                        queue.Enqueue((nx, ny));
                    }
                }
            }
            for (int t = 0; t <= n; t++) dist[s, t] = d[px[t], py[t]];
        }

        // dp[mask, i]: total moves still to come when the pawns in mask remain
        // and the knight stands on point i; Alice moves when an even number were taken
        int full = (1 << n) - 1;
        var dp = new int[full + 1, n + 1];
        for (int mask = 1; mask <= full; mask++)
        {
            bool alice = (n - System.Numerics.BitOperations.PopCount((uint)mask)) % 2 == 0;
            for (int i = 0; i <= n; i++)
            {
                if (i < n && ((mask >> i) & 1) == 1) continue; // the knight cannot stand on a live pawn
                int best = alice ? 0 : int.MaxValue;
                for (int j = 0; j < n; j++)
                {
                    if (((mask >> j) & 1) == 0) continue;
                    int v = dist[i, j] + dp[mask ^ (1 << j), j];
                    if (alice ? v > best : v < best) best = v;
                }
                dp[mask, i] = best;
            }
        }
        return dp[full, n];
    }
}
