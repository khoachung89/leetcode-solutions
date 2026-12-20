public class Solution
{
    public int FindShortestCycle(int n, int[][] edges)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        int best = int.MaxValue;
        var dist = new int[n];
        var parent = new int[n];
        for (int source = 0; source < n; source++)
        {
            Array.Fill(dist, -1);
            Array.Fill(parent, -1);
            dist[source] = 0;
            var queue = new Queue<int>();
            queue.Enqueue(source);
            while (queue.Count > 0)
            {
                int u = queue.Dequeue();
                foreach (int v in adj[u])
                {
                    if (dist[v] == -1)
                    {
                        dist[v] = dist[u] + 1;
                        parent[v] = u;
                        queue.Enqueue(v);
                    }
                    else if (parent[u] != v)
                    {
                        best = Math.Min(best, dist[u] + dist[v] + 1);
                    }
                }
            }
        }
        return best == int.MaxValue ? -1 : best;
    }
}
