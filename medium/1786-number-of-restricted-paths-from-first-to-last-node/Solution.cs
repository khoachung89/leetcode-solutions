public class Solution
{
    public int CountRestrictedPaths(int n, int[][] edges)
    {
        const int MOD = 1_000_000_007;
        var graph = new List<(int to, int w)>[n + 1];
        for (int i = 0; i <= n; i++) graph[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            graph[e[0]].Add((e[1], e[2]));
            graph[e[1]].Add((e[0], e[2]));
        }

        // Dijkstra from the last node: dist[x] = shortest distance from x to n.
        // Distances can exceed the int range, so use long.
        var dist = new long[n + 1];
        Array.Fill(dist, long.MaxValue);
        dist[n] = 0;
        var heap = new PriorityQueue<int, long>();
        heap.Enqueue(n, 0);
        while (heap.TryDequeue(out int u, out long d))
        {
            if (d > dist[u]) continue; // stale entry
            foreach (var (v, w) in graph[u])
            {
                if (d + w < dist[v])
                {
                    dist[v] = d + w;
                    heap.Enqueue(v, dist[v]);
                }
            }
        }

        // ways[x] = restricted paths from x to n. A step must go to a strictly
        // smaller dist, so process nodes by increasing dist (a topological order).
        var order = Enumerable.Range(1, n).OrderBy(x => dist[x]).ToArray();
        var ways = new long[n + 1];
        ways[n] = 1;
        foreach (int u in order)
        {
            if (u == n) continue;
            long total = 0;
            foreach (var (v, _) in graph[u])
            {
                if (dist[v] < dist[u]) total = (total + ways[v]) % MOD;
            }
            ways[u] = total;
            if (u == 1) break;
        }
        return (int)ways[1];
    }
}
