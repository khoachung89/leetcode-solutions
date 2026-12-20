public class Graph
{
    private readonly List<(int to, int cost)>[] adj; // node -> list of (to, cost)

    public Graph(int n, int[][] edges)
    {
        adj = new List<(int, int)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var edge in edges) AddEdge(edge);
    }

    public void AddEdge(int[] edge)
    {
        adj[edge[0]].Add((edge[1], edge[2]));
    }

    public int ShortestPath(int node1, int node2)
    {
        var dist = new long[adj.Length];
        Array.Fill(dist, long.MaxValue);
        dist[node1] = 0;
        var heap = new PriorityQueue<int, long>();
        heap.Enqueue(node1, 0);
        while (heap.TryDequeue(out int u, out long d))
        {
            if (u == node2) return (int)d; // the first time node2 is popped its distance is final
            if (d > dist[u]) continue;
            foreach (var (v, cost) in adj[u])
            {
                if (d + cost < dist[v])
                {
                    dist[v] = d + cost;
                    heap.Enqueue(v, d + cost);
                }
            }
        }
        return -1;
    }
}
