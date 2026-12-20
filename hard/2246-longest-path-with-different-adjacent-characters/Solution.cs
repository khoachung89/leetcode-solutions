public class Solution
{
    public int LongestPath(int[] parent, string s)
    {
        int n = parent.Length;
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        for (int v = 1; v < n; v++) children[parent[v]].Add(v);

        // BFS order: every node comes after its parent, so the reverse visits children first
        var order = new List<int>(n) { 0 };
        for (int i = 0; i < order.Count; i++) order.AddRange(children[order[i]]);

        var top1 = new int[n]; // longest valid downward chain hanging below u (in nodes)
        var top2 = new int[n]; // second longest, from a different child
        int best = 1;
        for (int i = n - 1; i >= 0; i--)
        {
            int u = order[i];
            int chain = 1 + top1[u];
            best = Math.Max(best, 1 + top1[u] + top2[u]);
            int p = parent[u];
            if (p >= 0 && s[p] != s[u])
            {
                if (chain > top1[p]) { top2[p] = top1[p]; top1[p] = chain; }
                else if (chain > top2[p]) top2[p] = chain;
            }
        }
        return best;
    }
}
