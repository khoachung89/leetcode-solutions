public class Solution
{
    public int[] MaxSubgraphScore(int n, int[][] edges, int[] good)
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
        // down[u]: best connected set inside u's subtree that contains u
        var down = good.Select(g => g == 1 ? 1 : -1).ToArray();
        for (int i = order.Count - 1; i >= 0; i--)
        {
            int u = order[i];
            if (parent[u] >= 0 && down[u] > 0) down[parent[u]] += down[u];
        }
        // rerooting: add the best gain from the part outside each subtree
        var ans = new int[n];
        ans[0] = down[0];
        foreach (int u in order)
        {
            int p = parent[u];
            if (p < 0) continue;
            int outside = ans[p] - Math.Max(down[u], 0);
            ans[u] = down[u] + Math.Max(outside, 0);
        }
        return ans;
    }
}
