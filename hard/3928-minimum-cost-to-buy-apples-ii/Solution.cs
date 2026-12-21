public class Solution
{
    public int[] MinCost(int n, int[] prices, int[][] roads)
    {
        var adj = new List<(int to, long c, long ct)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, long, long)>();
        foreach (var r in roads)
        {
            long c = r[2], ct = (long)r[2] * r[3];
            adj[r[0]].Add((r[1], c, ct));
            adj[r[1]].Add((r[0], c, ct));
        }
        var ans = new int[n];
        var dist = new long[2 * n];
        for (int s = 0; s < n; s++)
        {
            // layered Dijkstra: state 2v = at v empty, 2v+1 = at v carrying apples
            long limit = prices[s];
            Array.Fill(dist, long.MaxValue);
            dist[2 * s] = 0;
            var heap = new PriorityQueue<int, long>();
            heap.Enqueue(2 * s, 0);
            void Relax(long nd, int ns)
            {
                if (nd < limit && nd < dist[ns])
                {
                    dist[ns] = nd;
                    heap.Enqueue(ns, nd);
                }
            }
            while (heap.TryDequeue(out int state, out long d))
            {
                if (d > dist[state] || d >= limit) continue;
                if (state == 2 * s + 1)
                {
                    limit = d;
                    break;
                }
                int v = state >> 1, loaded = state & 1;
                if (loaded == 0) Relax(d + prices[v], 2 * v + 1);
                foreach (var (w, c, ct) in adj[v]) Relax(d + (loaded == 1 ? ct : c), 2 * w + loaded);
            }
            ans[s] = (int)limit;
        }
        return ans;
    }
}
