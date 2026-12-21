public class Solution
{
    public int MinTime(int n, int[][] edges)
    {
        var adj = new List<(int v, int start, int end)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int, int)>();
        foreach (var e in edges) adj[e[0]].Add((e[1], e[2], e[3]));

        var dist = new long[n]; // earliest arrival time at each node
        Array.Fill(dist, long.MaxValue);
        dist[0] = 0;
        var pq = new PriorityQueue<int, long>();
        pq.Enqueue(0, 0);
        while (pq.TryDequeue(out int u, out long t))
        {
            if (t > dist[u]) continue;
            if (u == n - 1) return (int)t;
            foreach (var (v, start, end) in adj[u])
            {
                if (t > end) continue; // the edge has already closed
                long arrive = Math.Max(t, start) + 1; // wait until it opens, then cross
                if (arrive < dist[v])
                {
                    dist[v] = arrive;
                    pq.Enqueue(v, arrive);
                }
            }
        }
        return -1;
    }
}
