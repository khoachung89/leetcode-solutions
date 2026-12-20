public class Solution
{
    public int[][] ModifiedGraphEdges(int n, int[][] edges, int source, int destination, int target)
    {
        var adj = new List<(int to, int edge)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        for (int e = 0; e < edges.Length; e++)
        {
            adj[edges[e][0]].Add((edges[e][1], e));
            adj[edges[e][1]].Add((edges[e][0], e));
        }

        long[] first = Dijkstra(n, edges, adj, source, null, 0);
        long diff = target - first[destination];
        if (diff < 0) return new int[0][]; // even all-ones is too long
        long[] second = Dijkstra(n, edges, adj, source, first, diff);
        if (second[destination] != target) return new int[0][]; // fixed edges already give a shorter path
        foreach (var e in edges) if (e[2] == -1) e[2] = 1;
        return edges;
    }

    // first == null: every -1 edge counts as weight 1. Otherwise a -1 edge u - v is raised,
    // when first used from u, so that dist[u] + w reaches first[v] + diff.
    private static long[] Dijkstra(int n, int[][] edges, List<(int to, int edge)>[] adj, int source,
                                   long[] first, long diff)
    {
        var dist = new long[n];
        Array.Fill(dist, long.MaxValue);
        dist[source] = 0;
        var heap = new PriorityQueue<int, long>();
        heap.Enqueue(source, 0);
        while (heap.TryDequeue(out int u, out long d))
        {
            if (d > dist[u]) continue;
            foreach (var (v, e) in adj[u])
            {
                long w = edges[e][2];
                if (w == -1)
                {
                    w = 1;
                    if (first != null)
                    {
                        long need = first[v] + diff - d;
                        if (need > 1)
                        {
                            w = need;
                            edges[e][2] = (int)need;
                        }
                    }
                }
                if (d + w < dist[v])
                {
                    dist[v] = d + w;
                    heap.Enqueue(v, d + w);
                }
            }
        }
        return dist;
    }
}
