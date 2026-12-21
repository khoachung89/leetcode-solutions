public class Solution
{
    public long MinCost(int n, string colors, int[][] edges)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        var parent = new int[n];
        Array.Fill(parent, -1);
        var seen = new bool[n];
        var order = new List<int> { 0 };
        seen[0] = true;
        for (int h = 0; h < order.Count; h++)
        {
            int u = order[h];
            foreach (int v in adj[u])
            {
                if (!seen[v]) { seen[v] = true; parent[v] = u; order.Add(v); }
            }
        }
        var size = new long[n];
        Array.Fill(size, 1L);
        for (int h = n - 1; h >= 0; h--)
        {
            int u = order[h];
            if (parent[u] >= 0) size[parent[u]] += size[u];
        }
        var outCost = new long[n];
        var inCost = new long[n];
        for (int u = 0; u < n; u++)
        {
            if (colors[u] == 'R') outCost[u] = size[u];
            else inCost[u] = size[u];
        }
        for (int h = n - 1; h >= 0; h--)
        {
            int u = order[h], p = parent[u];
            if (p >= 0)
            {
                outCost[p] += outCost[u];
                inCost[p] += Math.Min(inCost[u], outCost[u]);
            }
        }
        long totalOut = outCost[0], best = totalOut;
        for (int u = 0; u < n; u++) best = Math.Min(best, inCost[u] + totalOut - outCost[u]);
        return best;
    }
}
