public class Solution
{
    public long MaximumScoreAfterOperations(int[][] edges, int[] values)
    {
        int n = values.Length;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        // BFS order from the root, so children come after their parent.
        var parent = new int[n];
        Array.Fill(parent, -1);
        var order = new List<int> { 0 };
        var seen = new bool[n];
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
        // keep[u] = smallest total value left untaken in u's subtree
        // so that every root-to-leaf path through u keeps a non-zero value.
        var childKeep = new long[n];
        var hasChild = new bool[n];
        var keep = new long[n];
        long total = 0;
        for (int i = n - 1; i >= 0; i--)
        {
            int u = order[i];
            total += values[u];
            keep[u] = hasChild[u] ? Math.Min(values[u], childKeep[u]) : values[u];
            int p = parent[u];
            if (p >= 0)
            {
                hasChild[p] = true;
                childKeep[p] += keep[u];
            }
        }
        return total - keep[0];
    }
}
