public class Solution
{
    public int[] CountVisitedNodes(IList<int> edges)
    {
        int n = edges.Count;
        var indeg = new int[n];
        foreach (int v in edges) indeg[v]++;
        // peel off the tree nodes (Kahn); what survives lies on cycles
        var order = new List<int>();
        for (int u = 0; u < n; u++) if (indeg[u] == 0) order.Add(u);
        for (int i = 0; i < order.Count; i++)
        {
            int v = edges[order[i]];
            if (--indeg[v] == 0) order.Add(v);
        }
        var ans = new int[n];
        // every cycle node sees exactly its cycle
        for (int u = 0; u < n; u++)
        {
            if (indeg[u] > 0 && ans[u] == 0)
            {
                var cycle = new List<int> { u };
                for (int v = edges[u]; v != u; v = edges[v]) cycle.Add(v);
                foreach (int c in cycle) ans[c] = cycle.Count;
            }
        }
        // a tree node sees itself plus everything its successor sees
        for (int i = order.Count - 1; i >= 0; i--)
        {
            int u = order[i];
            ans[u] = ans[edges[u]] + 1;
        }
        return ans;
    }
}
