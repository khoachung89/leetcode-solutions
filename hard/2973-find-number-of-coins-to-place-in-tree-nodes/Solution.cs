public class Solution
{
    public long[] PlacedCoins(int[][] edges, int[] cost)
    {
        int n = cost.Length;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        // iterative DFS order from the root, so deep trees do not overflow the stack
        var parent = new int[n];
        Array.Fill(parent, -1);
        var seen = new bool[n];
        var order = new List<int>(n);
        var stack = new Stack<int>();
        stack.Push(0);
        seen[0] = true;
        while (stack.Count > 0)
        {
            int u = stack.Pop();
            order.Add(u);
            foreach (int v in adj[u])
            {
                if (seen[v]) continue;
                seen[v] = true;
                parent[v] = u;
                stack.Push(v);
            }
        }
        var size = new int[n];
        Array.Fill(size, 1);
        // keep[u]: the 3 largest and 2 smallest costs of u's subtree (sorted)
        var keep = new List<long>[n];
        for (int i = 0; i < n; i++) keep[i] = new List<long> { cost[i] };
        var ans = new long[n];
        for (int k = n - 1; k >= 0; k--)
        {
            int u = order[k]; // children are finished before their parent
            var vals = keep[u];
            vals.Sort();
            if (vals.Count > 5)
            {
                var trimmed = new List<long> { vals[0], vals[1] };
                trimmed.AddRange(vals.GetRange(vals.Count - 3, 3));
                vals = trimmed;
            }
            keep[u] = vals;
            int m = vals.Count;
            if (size[u] < 3) ans[u] = 1;
            else
            {
                long best = Math.Max(vals[m - 1] * vals[m - 2] * vals[m - 3], vals[0] * vals[1] * vals[m - 1]);
                ans[u] = Math.Max(best, 0);
            }
            int p = parent[u];
            if (p >= 0)
            {
                size[p] += size[u];
                keep[p].AddRange(vals);
            }
        }
        return ans;
    }
}
