public class Solution
{
    public bool[] FindAnswer(int n, int[][] edges)
    {
        var adj = new List<(int To, int W)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2]));
            adj[e[1]].Add((e[0], e[2]));
        }

        long[] Dijkstra(int src)
        {
            var dist = new long[n];
            Array.Fill(dist, long.MaxValue);
            dist[src] = 0;
            var pq = new PriorityQueue<int, long>();
            pq.Enqueue(src, 0);
            while (pq.TryDequeue(out int u, out long d))
            {
                if (d > dist[u]) continue;
                foreach (var (v, w) in adj[u])
                {
                    if (d + w < dist[v])
                    {
                        dist[v] = d + w;
                        pq.Enqueue(v, dist[v]);
                    }
                }
            }
            return dist;
        }

        var fromStart = Dijkstra(0);
        var fromEnd = Dijkstra(n - 1);
        long total = fromStart[n - 1];
        var answer = new bool[edges.Length];
        if (total == long.MaxValue) return answer;
        for (int i = 0; i < edges.Length; i++)
        {
            int a = edges[i][0], b = edges[i][1], w = edges[i][2];
            // unreachable ends hold long.MaxValue; check them before adding to avoid overflow
            bool ab = fromStart[a] != long.MaxValue && fromEnd[b] != long.MaxValue
                      && fromStart[a] + w + fromEnd[b] == total;
            bool ba = fromStart[b] != long.MaxValue && fromEnd[a] != long.MaxValue
                      && fromStart[b] + w + fromEnd[a] == total;
            answer[i] = ab || ba;
        }
        return answer;
    }
}
