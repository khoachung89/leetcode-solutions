public class Solution
{
    public int MinIncrease(int n, int[][] edges, int[] cost)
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
        var order = new List<int>(n);
        var seen = new bool[n];
        seen[0] = true;
        var stack = new Stack<int>();
        stack.Push(0);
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
        var best = new long[n]; // heaviest path from a node down to a leaf
        var top = new long[n];  // largest best[] among a node's children
        // children before parents
        for (int i = n - 1; i >= 0; i--)
        {
            int u = order[i];
            best[u] = cost[u] + top[u];
            int p = parent[u];
            if (p != -1 && best[u] > top[p]) top[p] = best[u];
        }
        int changes = 0;
        // a child lighter than its heaviest sibling must have its own cost raised once
        for (int u = 1; u < n; u++) if (best[u] < top[parent[u]]) changes++;
        return changes;
    }
}
