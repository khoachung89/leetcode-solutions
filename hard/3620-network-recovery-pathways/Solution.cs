public class Solution
{
    public int FindMaxPathScore(int[][] edges, bool[] online, long k)
    {
        int n = online.Length;
        var adj = new List<(int v, int c)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        var indeg = new int[n];
        var costSet = new SortedSet<int>();
        foreach (var e in edges)
        {
            // keep only edges whose both ends are online
            if (!online[e[0]] || !online[e[1]]) continue;
            adj[e[0]].Add((e[1], e[2]));
            indeg[e[1]]++;
            costSet.Add(e[2]);
        }
        // topological order of the DAG (Kahn)
        var order = new List<int>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) order.Add(i);
        for (int h = 0; h < order.Count; h++)
            foreach (var (v, _) in adj[order[h]])
                if (--indeg[v] == 0) order.Add(v);

        var dist = new long[n];
        // cheapest path 0 -> n-1 using only edges with cost >= limit
        bool Feasible(int limit)
        {
            Array.Fill(dist, long.MaxValue);
            dist[0] = 0;
            foreach (int u in order)
            {
                long du = dist[u];
                if (du == long.MaxValue) continue;
                foreach (var (v, c) in adj[u])
                    if (c >= limit && du + c < dist[v]) dist[v] = du + c;
            }
            return dist[n - 1] <= k;
        }

        var costs = costSet.ToArray();
        if (costs.Length == 0 || !Feasible(costs[0])) return -1;
        int lo = 0, hi = costs.Length - 1; // costs[lo] is always feasible
        while (lo < hi)
        {
            int mid = (lo + hi + 1) / 2;
            if (Feasible(costs[mid])) lo = mid;
            else hi = mid - 1;
        }
        return costs[lo];
    }
}
