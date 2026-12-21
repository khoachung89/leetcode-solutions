public class Solution
{
    public int MinCost(int n, int[][] edges)
    {
        var adj = new List<(int to, int w)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2]));
            adj[e[1]].Add((e[0], 2 * e[2])); // the reversed edge, used from v
        }
        var dist = new long[n];
        Array.Fill(dist, long.MaxValue);
        dist[0] = 0;
        var pq = new PriorityQueue<int, long>();
        pq.Enqueue(0, 0);
        while (pq.TryDequeue(out int u, out long d))
        {
            if (d > dist[u]) continue;
            if (u == n - 1) return (int)d;
            foreach (var (v, w) in adj[u])
            {
                long nd = d + w;
                if (nd < dist[v])
                {
                    dist[v] = nd;
                    pq.Enqueue(v, nd);
                }
            }
        }
        return -1;
    }
}
