public class Solution
{
    public int MaxKDivisibleComponents(int n, int[][] edges, int[] values, int k)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        // BFS order from node 0; parents come before children
        var parent = new int[n];
        Array.Fill(parent, -1);
        var seen = new bool[n];
        var order = new List<int> { 0 };
        seen[0] = true;
        for (int i = 0; i < order.Count; i++)
        {
            int u = order[i];
            foreach (int v in adj[u])
            {
                if (!seen[v])
                {
                    seen[v] = true;
                    parent[v] = u;
                    order.Add(v);
                }
            }
        }
        var rem = new long[n]; // subtree sum modulo k
        for (int i = 0; i < n; i++) rem[i] = values[i] % k;
        int components = 0;
        for (int i = order.Count - 1; i >= 0; i--)
        {
            int u = order[i];
            if (rem[u] == 0) components++;
            else if (parent[u] >= 0) rem[parent[u]] = (rem[parent[u]] + rem[u]) % k;
        }
        return components;
    }
}
