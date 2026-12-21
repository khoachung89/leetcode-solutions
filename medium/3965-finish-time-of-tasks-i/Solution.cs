public class Solution
{
    public long FinishTime(int n, int[][] edges, int[] baseTime)
    {
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        foreach (var e in edges) children[e[0]].Add(e[1]);
        var order = new List<int> { 0 };
        for (int h = 0; h < order.Count; h++) order.AddRange(children[order[h]]); // BFS
        var finish = new long[n];
        for (int h = n - 1; h >= 0; h--) // children before parents
        {
            int u = order[h];
            if (children[u].Count == 0) { finish[u] = baseTime[u]; continue; }
            long lo = long.MaxValue, hi = long.MinValue;
            foreach (int c in children[u]) { lo = Math.Min(lo, finish[c]); hi = Math.Max(hi, finish[c]); }
            finish[u] = hi + (hi - lo) + baseTime[u];
        }
        return finish[0];
    }
}
