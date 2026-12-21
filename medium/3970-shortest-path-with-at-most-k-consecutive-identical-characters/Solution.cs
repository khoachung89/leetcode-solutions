public class Solution
{
    public int ShortestPath(int n, int[][] edges, string labels, int k)
    {
        if (n == 1) return 0;
        var adj = new List<(int v, int w)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges) adj[e[0]].Add((e[1], e[2]));
        // state id = node * (k + 1) + run, run = length of the equal-label block ending at node
        int width = k + 1;
        var dist = new long[n * width];
        Array.Fill(dist, long.MaxValue);
        dist[1] = 0;
        var pq = new PriorityQueue<int, long>();
        pq.Enqueue(1, 0);
        while (pq.TryDequeue(out int id, out long d))
        {
            if (d > dist[id]) continue;
            int u = id / width, run = id % width;
            if (u == n - 1) return (int)d; // first time the target is popped is optimal
            foreach (var (v, w) in adj[u])
            {
                int nrun = labels[v] == labels[u] ? run + 1 : 1;
                if (nrun > k) continue;
                long nd = d + w;
                int nid = v * width + nrun;
                if (nd < dist[nid])
                {
                    dist[nid] = nd;
                    pq.Enqueue(nid, nd);
                }
            }
        }
        return -1;
    }
}
