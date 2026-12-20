public class Solution
{
    public int MinTime(int n, int[][] edges, IList<bool> hasApple)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        // Order the vertices from the root (edges may point either way), remembering parents.
        var parent = new int[n];
        var seen = new bool[n];
        var order = new List<int> { 0 };
        seen[0] = true;
        parent[0] = -1;
        for (int i = 0; i < order.Count; i++)
        {
            int v = order[i];
            foreach (int w in adj[v])
            {
                if (seen[w]) continue;
                seen[w] = true;
                parent[w] = v;
                order.Add(w);
            }
        }
        // need[v]: the subtree of v holds an apple, so the edge above v is walked twice.
        var need = hasApple.ToArray();
        int total = 0;
        for (int i = order.Count - 1; i > 0; i--)
        {
            int v = order[i];
            if (!need[v]) continue;
            total += 2;
            need[parent[v]] = true;
        }
        return total;
    }
}
