public class Solution
{
    public int MinimumDiameterAfterMerge(int[][] edges1, int[][] edges2)
    {
        int d1 = Diameter(edges1);
        int d2 = Diameter(edges2);
        // Join the two centres: each side contributes its radius ceil(d / 2), plus the new edge.
        return Math.Max(Math.Max(d1, d2), (d1 + 1) / 2 + (d2 + 1) / 2 + 1);
    }

    private static int Diameter(int[][] edges)
    {
        int n = edges.Length + 1;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        var (a, _) = Bfs(adj, 0); // the farthest node from any node is one end of a diameter
        return Bfs(adj, a).dist;
    }

    private static (int far, int dist) Bfs(List<int>[] adj, int start)
    {
        int n = adj.Length;
        var dist = new int[n];
        Array.Fill(dist, -1);
        var q = new int[n];
        int head = 0, tail = 0, far = start;
        dist[start] = 0;
        q[tail++] = start;
        while (head < tail)
        {
            int u = q[head++];
            if (dist[u] > dist[far]) far = u;
            foreach (int v in adj[u])
            {
                if (dist[v] < 0)
                {
                    dist[v] = dist[u] + 1;
                    q[tail++] = v;
                }
            }
        }
        return (far, dist[far]);
    }
}
