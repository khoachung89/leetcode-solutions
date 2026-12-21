public class Solution
{
    public int[] TimeTaken(int[][] edges)
    {
        int n = edges.Length + 1;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        static int Cost(int v) => v % 2 == 1 ? 1 : 2; // time to spread into node v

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

        var best1 = new int[n];
        var best2 = new int[n];
        var bestChild = new int[n];
        Array.Fill(bestChild, -1);
        for (int k = n - 1; k >= 0; k--)
        {
            int u = order[k], p = parent[u];
            if (p < 0) continue;
            int val = Cost(u) + best1[u];
            if (val > best1[p])
            {
                best2[p] = best1[p];
                best1[p] = val;
                bestChild[p] = u;
            }
            else if (val > best2[p])
            {
                best2[p] = val;
            }
        }

        var up = new int[n];
        foreach (int u in order)
        {
            foreach (int v in adj[u])
            {
                if (v == parent[u]) continue;
                int other = bestChild[u] == v ? best2[u] : best1[u];
                up[v] = Cost(u) + Math.Max(up[u], other);
            }
        }
        var result = new int[n];
        for (int u = 0; u < n; u++) result[u] = Math.Max(best1[u], up[u]);
        return result;
    }
}
