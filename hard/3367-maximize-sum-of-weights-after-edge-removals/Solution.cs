public class Solution
{
    public long MaximizeSumOfWeights(int[][] edges, int k)
    {
        int n = edges.Length + 1;
        var adj = new List<(int to, int w)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2]));
            adj[e[1]].Add((e[0], e[2]));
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
            foreach (var (v, _) in adj[u])
            {
                if (seen[v]) continue;
                seen[v] = true;
                parent[v] = u;
                stack.Push(v);
            }
        }
        // keep0[u]: up to k child edges at u; keep1[u]: up to k - 1 (parent edge kept)
        var keep0 = new long[n];
        var keep1 = new long[n];
        var gains = new List<long>();
        for (int idx = n - 1; idx >= 0; idx--)
        {
            int u = order[idx];
            long baseSum = 0;
            gains.Clear();
            foreach (var (v, w) in adj[u])
            {
                if (v == parent[u]) continue;
                baseSum += keep0[v];
                long g = w + keep1[v] - keep0[v];
                if (g > 0) gains.Add(g);
            }
            gains.Sort((a, b) => b.CompareTo(a));
            long s0 = baseSum, s1 = baseSum;
            for (int i = 0; i < gains.Count && i < k; i++)
            {
                s0 += gains[i];
                if (i < k - 1) s1 += gains[i];
            }
            keep0[u] = s0;
            keep1[u] = s1;
        }
        return keep0[0];
    }
}
