public class Solution
{
    public int[] MinEdgeReversals(int n, int[][] edges)
    {
        // adj[u] holds (v, w): w = 0 if the edge already points u -> v, 1 if it must be reversed.
        var adj = new List<(int v, int w)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], 0));
            adj[e[1]].Add((e[0], 1));
        }

        // Pass 1: reversals needed with node 0 as the root, plus a BFS order.
        var parent = new int[n];
        Array.Fill(parent, -1);
        var seen = new bool[n];
        var order = new List<int> { 0 };
        seen[0] = true;
        int baseCost = 0;
        for (int i = 0; i < order.Count; i++)
        {
            int u = order[i];
            foreach (var (v, w) in adj[u])
            {
                if (seen[v]) continue;
                seen[v] = true;
                parent[v] = u;
                baseCost += w;
                order.Add(v);
            }
        }

        // Pass 2: move the root across one edge at a time (rerooting).
        var ans = new int[n];
        ans[0] = baseCost;
        foreach (int u in order)
        {
            foreach (var (v, w) in adj[u])
            {
                // Edge u -> v costs w from u's side and 1 - w from v's side.
                if (parent[v] == u) ans[v] = ans[u] + (w == 0 ? 1 : -1);
            }
        }
        return ans;
    }
}
