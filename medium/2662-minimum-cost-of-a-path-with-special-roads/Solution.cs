public class Solution
{
    public int MinimumCost(int[] start, int[] target, int[][] specialRoads)
    {
        int tx = target[0], ty = target[1];
        int k = specialRoads.Length + 1;
        // node 0 is the start, node j + 1 is the end point of road j
        var px = new long[k];
        var py = new long[k];
        px[0] = start[0];
        py[0] = start[1];
        for (int j = 0; j < specialRoads.Length; j++)
        {
            px[j + 1] = specialRoads[j][2];
            py[j + 1] = specialRoads[j][3];
        }
        var dist = new long[k];
        Array.Fill(dist, long.MaxValue);
        dist[0] = 0;
        var done = new bool[k];
        long best = Math.Abs(tx - start[0]) + Math.Abs(ty - start[1]);
        for (int it = 0; it < k; it++)
        {
            int u = -1;
            for (int v = 0; v < k; v++)
                if (!done[v] && (u == -1 || dist[v] < dist[u])) u = v;
            if (dist[u] == long.MaxValue) break;
            done[u] = true;
            best = Math.Min(best, dist[u] + Math.Abs(tx - px[u]) + Math.Abs(ty - py[u]));
            for (int j = 0; j < specialRoads.Length; j++)
            {
                var r = specialRoads[j];
                long nd = dist[u] + Math.Abs(r[0] - px[u]) + Math.Abs(r[1] - py[u]) + r[4];
                if (nd < dist[j + 1]) dist[j + 1] = nd;
            }
        }
        return (int)best;
    }
}
