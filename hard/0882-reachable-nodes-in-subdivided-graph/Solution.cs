public class Solution
{
    public int ReachableNodes(int[][] edges, int maxMoves, int n)
    {
        // An edge split into cnt new nodes is a path of length cnt + 1 between its ends.
        var adj = new List<(int to, int w)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2] + 1));
            adj[e[1]].Add((e[0], e[2] + 1));
        }
        // Dijkstra over the original nodes only.
        var dist = new long[n];
        Array.Fill(dist, long.MaxValue);
        dist[0] = 0;
        var heap = new PriorityQueue<int, long>();
        heap.Enqueue(0, 0);
        while (heap.TryDequeue(out int u, out long d))
        {
            if (d > dist[u]) continue;
            foreach (var (v, w) in adj[u])
            {
                long nd = d + w;
                if (nd < dist[v])
                {
                    dist[v] = nd;
                    heap.Enqueue(v, nd);
                }
            }
        }
        int result = dist.Count(x => x <= maxMoves);
        // Each edge: walk in from both ends with the moves left over; the two walks may overlap.
        foreach (var e in edges)
        {
            long fromU = Math.Max(0, maxMoves - dist[e[0]]); // unreachable (MaxValue) gives 0
            long fromV = Math.Max(0, maxMoves - dist[e[1]]);
            result += (int)Math.Min(e[2], fromU + fromV);
        }
        return result;
    }
}
