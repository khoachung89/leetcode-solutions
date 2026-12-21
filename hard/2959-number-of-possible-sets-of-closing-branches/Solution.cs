public class Solution
{
    public int NumberOfSets(int n, int maxDistance, int[][] roads)
    {
        const int INF = int.MaxValue / 4;
        var baseDist = new int[n, n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) baseDist[i, j] = INF;
        foreach (var r in roads)
        {
            int u = r[0], v = r[1], w = r[2];
            if (w < baseDist[u, v]) baseDist[u, v] = baseDist[v, u] = w;
        }
        int count = 0;
        var dist = new int[n, n];
        var nodes = new List<int>();
        for (int mask = 0; mask < (1 << n); mask++) // mask = branches that stay open
        {
            nodes.Clear();
            for (int i = 0; i < n; i++) if (((mask >> i) & 1) == 1) nodes.Add(i);
            Array.Copy(baseDist, dist, baseDist.Length);
            foreach (int x in nodes) dist[x, x] = 0;
            foreach (int m in nodes) // Floyd-Warshall restricted to open branches
            {
                foreach (int a in nodes)
                {
                    if (dist[a, m] == INF) continue;
                    foreach (int b in nodes)
                    {
                        if (dist[a, m] + dist[m, b] < dist[a, b]) dist[a, b] = dist[a, m] + dist[m, b];
                    }
                }
            }
            bool ok = true;
            foreach (int a in nodes)
            {
                foreach (int b in nodes)
                {
                    if (dist[a, b] > maxDistance) { ok = false; break; }
                }
                if (!ok) break;
            }
            if (ok) count++;
        }
        return count;
    }
}
