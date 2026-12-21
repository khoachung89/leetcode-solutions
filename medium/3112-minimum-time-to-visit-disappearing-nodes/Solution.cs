public class Solution
{
    public int[] MinimumTime(int n, int[][] edges, int[] disappear)
    {
        var adj = new List<(int to, int w)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2]));
            adj[e[1]].Add((e[0], e[2]));
        }

        var dist = new int[n];
        Array.Fill(dist, -1);
        var best = new long[n];
        Array.Fill(best, long.MaxValue);
        best[0] = 0;
        var pq = new PriorityQueue<int, long>();
        pq.Enqueue(0, 0);
        while (pq.TryDequeue(out int u, out long d))
        {
            if (dist[u] != -1) continue; // already settled
            dist[u] = (int)d;
            foreach (var (v, w) in adj[u])
            {
                long nd = d + w;
                // only arrive if the node still exists at that moment
                if (nd < disappear[v] && nd < best[v])
                {
                    best[v] = nd;
                    pq.Enqueue(v, nd);
                }
            }
        }
        return dist;
    }
}
