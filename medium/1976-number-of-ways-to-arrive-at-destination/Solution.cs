public class Solution
{
    public int CountPaths(int n, int[][] roads)
    {
        const long MOD = 1_000_000_007;
        var adj = new List<(int to, long w)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, long)>();
        foreach (var r in roads)
        {
            adj[r[0]].Add((r[1], r[2]));
            adj[r[1]].Add((r[0], r[2]));
        }
        var dist = new long[n];
        Array.Fill(dist, long.MaxValue);
        var ways = new long[n];
        dist[0] = 0;
        ways[0] = 1;
        var pq = new PriorityQueue<int, long>();
        pq.Enqueue(0, 0);
        while (pq.TryDequeue(out int u, out long d))
        {
            if (d > dist[u]) continue; // stale entry
            foreach (var (v, w) in adj[u])
            {
                long nd = d + w;
                if (nd < dist[v])
                {
                    dist[v] = nd;
                    ways[v] = ways[u];
                    pq.Enqueue(v, nd);
                }
                else if (nd == dist[v])
                {
                    ways[v] = (ways[v] + ways[u]) % MOD;
                }
            }
        }
        return (int)ways[n - 1];
    }
}
