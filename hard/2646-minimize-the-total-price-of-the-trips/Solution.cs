public class Solution
{
    public int MinimumTotalPrice(int n, int[][] edges, int[] price, int[][] trips)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges) { adj[e[0]].Add(e[1]); adj[e[1]].Add(e[0]); }

        // 1) How many times each node is used over all trips.
        var count = new int[n];
        foreach (var t in trips)
        {
            int start = t[0], end = t[1];
            var parent = Enumerable.Repeat(-1, n).ToArray();
            parent[start] = start;
            var stack = new Stack<int>();
            stack.Push(start);
            while (stack.Count > 0)
            {
                int u = stack.Pop();
                foreach (int v in adj[u])
                    if (parent[v] == -1) { parent[v] = u; stack.Push(v); }
            }
            int node = end;
            while (true)
            {
                count[node]++;
                if (node == start) break;
                node = parent[node];
            }
        }

        // 2) Tree DP rooted at 0: full[u] / half[u] = cheapest cost of u's subtree
        //    when u keeps its price / u is halved (then no child may be halved).
        var order = new List<int> { 0 };
        var par = Enumerable.Repeat(-1, n).ToArray();
        par[0] = 0;
        for (int h = 0; h < order.Count; h++)
        {
            int u = order[h];
            foreach (int v in adj[u])
                if (par[v] == -1) { par[v] = u; order.Add(v); }
        }
        var full = new int[n];
        var half = new int[n];
        for (int u = 0; u < n; u++) { full[u] = count[u] * price[u]; half[u] = full[u] / 2; }
        for (int k = order.Count - 1; k > 0; k--)
        {
            int u = order[k], p = par[u];
            full[p] += Math.Min(full[u], half[u]);
            half[p] += full[u];
        }
        return Math.Min(full[0], half[0]);
    }
}
