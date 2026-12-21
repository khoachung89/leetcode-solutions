using System.Numerics;

public class Solution
{
    public int MinActivationCost(int[][] edges, int[] values)
    {
        int n = values.Length;
        var adj = new List<(int to, int cost)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2]));
            adj[e[1]].Add((e[0], e[2]));
        }
        // popcount(x ^ y) has the parity of popcount(x) + popcount(y), so only each node's parity matters.
        var bit = new int[n];
        for (int i = 0; i < n; i++) bit[i] = BitOperations.PopCount((uint)values[i]) & 1;

        // Iterative DFS order from node 0 (parents before children).
        var parent = new int[n];
        var upCost = new long[n];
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
            foreach (var (v, c) in adj[u])
            {
                if (seen[v]) continue;
                seen[v] = true;
                parent[v] = u;
                upCost[v] = c;
                stack.Push(v);
            }
        }

        const long Inf = long.MaxValue / 4;
        // down[u, p]: cheapest path from u down into its subtree (u alone counts) with node parity p.
        var down = new long[n, 2];
        for (int u = 0; u < n; u++)
        {
            down[u, 0] = Inf;
            down[u, 1] = Inf;
            down[u, bit[u]] = 0;
        }
        long best = Inf;
        for (int i = n - 1; i >= 0; i--)
        {
            int v = order[i];
            int u = parent[v];
            if (u < 0) continue;
            long c = upCost[v];
            // Join a path ending at u with one going down through v: total parity p ^ p = 0.
            for (int p = 0; p < 2; p++) best = Math.Min(best, down[v, p] + c + down[u, p]);
            for (int q = 0; q < 2; q++)
            {
                int t = bit[u] ^ q;
                down[u, t] = Math.Min(down[u, t], down[v, q] + c);
            }
        }
        return best >= Inf ? -1 : (int)best;
    }
}
