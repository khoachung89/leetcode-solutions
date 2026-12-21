public class Solution
{
    public long[] MinTimeMaxPower(int n, int[][] edges, int power, int[] cost, int source, int target)
    {
        const long Inf = long.MaxValue;
        // dist[p][v] = least time to stand at v with exactly p power left
        var dist = new long[power + 1][];
        for (int p = 0; p <= power; p++)
        {
            dist[p] = new long[n];
            Array.Fill(dist[p], Inf);
        }
        dist[power][source] = 0;
        // every move spends cost >= 1, so power only falls: sweep levels from high to low
        for (int p = power; p > 0; p--)
        {
            var row = dist[p];
            foreach (var e in edges)
            {
                int u = e[0], v = e[1];
                if (row[u] != Inf && p >= cost[u])
                {
                    int q = p - cost[u];
                    long cand = row[u] + e[2];
                    if (cand < dist[q][v]) dist[q][v] = cand;
                }
            }
        }
        long bestTime = Inf;
        long bestPower = -1;
        for (int p = power; p >= 0; p--)
        {
            // high power first, so ties keep the larger power
            if (dist[p][target] < bestTime)
            {
                bestTime = dist[p][target];
                bestPower = p;
            }
        }
        return bestTime == Inf ? new long[] { -1, -1 } : new long[] { bestTime, bestPower };
    }
}
