public class Solution
{
    public int NetworkDelayTime(int[][] times, int n, int k)
    {
        const int INF = int.MaxValue;
        var adj = new List<(int to, int w)>[n + 1];
        for (int i = 0; i <= n; i++) adj[i] = new List<(int, int)>();
        foreach (var t in times) adj[t[0]].Add((t[1], t[2]));
        var dist = new int[n + 1];
        Array.Fill(dist, INF);
        var done = new bool[n + 1];
        dist[k] = 0;
        // Dense Dijkstra: n is small, so picking the closest node by scanning is enough.
        for (int round = 0; round < n; round++)
        {
            int u = -1, best = INF;
            for (int v = 1; v <= n; v++)
            {
                if (!done[v] && dist[v] < best)
                {
                    u = v;
                    best = dist[v];
                }
            }
            if (u == -1) break;
            done[u] = true;
            foreach (var (to, w) in adj[u])
            {
                if (best + w < dist[to]) dist[to] = best + w;
            }
        }
        int ans = 0;
        for (int v = 1; v <= n; v++) ans = Math.Max(ans, dist[v]);
        return ans == INF ? -1 : ans;
    }
}
