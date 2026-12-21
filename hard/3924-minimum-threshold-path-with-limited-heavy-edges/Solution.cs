public class Solution
{
    public int MinimumThreshold(int n, int[][] edges, int source, int target, int k)
    {
        if (source == target) return 0;
        var adj = new List<(int to, int w)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2]));
            adj[e[1]].Add((e[0], e[2]));
        }

        // 0-1 BFS: light edges cost 0, heavy edges cost 1; returns the fewest heavy edges
        int HeavyNeeded(int threshold)
        {
            var dist = new int[n];
            Array.Fill(dist, int.MaxValue);
            dist[source] = 0;
            var dq = new LinkedList<int>();
            dq.AddLast(source);
            while (dq.Count > 0)
            {
                int u = dq.First!.Value;
                dq.RemoveFirst();
                foreach (var (v, w) in adj[u])
                {
                    int heavy = w > threshold ? 1 : 0;
                    int nd = dist[u] + heavy;
                    if (nd < dist[v])
                    {
                        dist[v] = nd;
                        if (heavy == 1) dq.AddLast(v);
                        else dq.AddFirst(v);
                    }
                }
            }
            return dist[target];
        }

        var set = new SortedSet<int> { 0 };
        foreach (var e in edges) set.Add(e[2]);
        var cands = set.ToArray();
        if (HeavyNeeded(cands[^1]) > k) return -1;
        int lo = 0, hi = cands.Length - 1;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (HeavyNeeded(cands[mid]) <= k) hi = mid;
            else lo = mid + 1;
        }
        return cands[lo];
    }
}
