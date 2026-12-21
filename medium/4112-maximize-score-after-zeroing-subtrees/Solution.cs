public class Solution
{
    public int MaxScore(int[] parent, int[] op, int[] score)
    {
        int n = parent.Length;
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        for (int i = 1; i < n; i++) children[parent[i]].Add(i);
        var order = new List<int> { 0 };
        for (int h = 0; h < order.Count; h++) order.AddRange(children[order[h]]);
        var best = new long[n];
        for (int h = n - 1; h >= 0; h--)
        {
            int u = order[h];
            var ch = children[u];
            if (ch.Count == 0) { best[u] = score[u]; continue; }
            long total = 0, low = long.MaxValue;
            foreach (int v in ch)
            {
                total += best[v];
                low = Math.Min(low, best[v]);
            }
            if (op[u] == 1 || low < 0) total -= low;
            best[u] = score[u] + total;
        }
        return (int)best[0];
    }
}
