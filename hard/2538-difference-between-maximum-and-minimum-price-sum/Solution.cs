public class Solution
{
    public long MaxOutput(int n, int[][] edges, int[] price)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        // iterative DFS order from node 0 (avoids deep recursion)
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
                if (!seen[v])
                {
                    seen[v] = true;
                    parent[v] = u;
                    stack.Push(v);
                }
            }
        }
        // full[u]: best downward path from u, far end counted
        // cut[u]:  best downward path from u, far end left out
        var full = new long[n];
        var cut = new long[n];
        long ans = 0;
        for (int i = n - 1; i >= 0; i--)
        {
            int u = order[i];
            long f = price[u], c = 0;
            foreach (int v in adj[u])
            {
                if (v == parent[u]) continue;
                // join the best branch seen so far with branch v; exactly one end is left out
                ans = Math.Max(ans, Math.Max(f + cut[v], c + full[v]));
                f = Math.Max(f, full[v] + price[u]);
                c = Math.Max(c, cut[v] + price[u]);
            }
            full[u] = f;
            cut[u] = c;
        }
        return ans;
    }
}
