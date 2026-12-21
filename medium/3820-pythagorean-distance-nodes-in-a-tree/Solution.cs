public class Solution
{
    public int SpecialNodes(int n, int[][] edges, int x, int y, int z)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }

        int[] Bfs(int src)
        {
            var dist = new int[n];
            Array.Fill(dist, -1);
            dist[src] = 0;
            var q = new Queue<int>();
            q.Enqueue(src);
            while (q.Count > 0)
            {
                int u = q.Dequeue();
                foreach (int v in adj[u])
                {
                    if (dist[v] < 0)
                    {
                        dist[v] = dist[u] + 1;
                        q.Enqueue(v);
                    }
                }
            }
            return dist;
        }

        int[] dx = Bfs(x), dy = Bfs(y), dz = Bfs(z);
        int count = 0;
        for (int u = 0; u < n; u++)
        {
            var t = new long[] { dx[u], dy[u], dz[u] };
            Array.Sort(t);
            if (t[0] * t[0] + t[1] * t[1] == t[2] * t[2]) count++;
        }
        return count;
    }
}
