public class Solution
{
    private const long Inf = long.MaxValue / 4;

    public long MinimumWeight(int n, int[][] edges, int src1, int src2, int dest)
    {
        var fwd = new List<(int to, int w)>[n];
        var rev = new List<(int to, int w)>[n];
        for (int i = 0; i < n; i++)
        {
            fwd[i] = new List<(int, int)>();
            rev[i] = new List<(int, int)>();
        }
        foreach (var e in edges)
        {
            fwd[e[0]].Add((e[1], e[2]));
            rev[e[1]].Add((e[0], e[2]));
        }
        var d1 = Dijkstra(fwd, src1);
        var d2 = Dijkstra(fwd, src2);
        var d3 = Dijkstra(rev, dest); // distance from each node to dest
        long best = Inf;
        for (int v = 0; v < n; v++)
        {
            if (d1[v] < Inf && d2[v] < Inf && d3[v] < Inf)
                best = Math.Min(best, d1[v] + d2[v] + d3[v]);
        }
        return best == Inf ? -1 : best;
    }

    private static long[] Dijkstra(List<(int to, int w)>[] graph, int start)
    {
        var dist = new long[graph.Length];
        Array.Fill(dist, Inf);
        dist[start] = 0;
        var pq = new PriorityQueue<int, long>();
        pq.Enqueue(start, 0);
        while (pq.TryDequeue(out int u, out long d))
        {
            if (d > dist[u]) continue;
            foreach (var (v, w) in graph[u])
            {
                long nd = d + w;
                if (nd < dist[v])
                {
                    dist[v] = nd;
                    pq.Enqueue(v, nd);
                }
            }
        }
        return dist;
    }
}
