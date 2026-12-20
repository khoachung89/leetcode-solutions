public class Solution
{
    public bool IsPossible(int n, IList<IList<int>> edges)
    {
        var adj = new HashSet<int>[n + 1];
        for (int v = 0; v <= n; v++) adj[v] = new HashSet<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        var odd = new List<int>();
        for (int v = 1; v <= n; v++) if (adj[v].Count % 2 == 1) odd.Add(v);
        bool Free(int a, int b) => !adj[a].Contains(b);

        if (odd.Count == 0) return true;
        if (odd.Count == 2)
        {
            int a = odd[0], b = odd[1];
            if (Free(a, b)) return true;
            // route through a third node joined to neither a nor b
            for (int c = 1; c <= n; c++)
                if (c != a && c != b && Free(a, c) && Free(b, c)) return true;
            return false;
        }
        if (odd.Count == 4)
        {
            int a = odd[0], b = odd[1], c = odd[2], d = odd[3];
            return (Free(a, b) && Free(c, d)) || (Free(a, c) && Free(b, d)) || (Free(a, d) && Free(b, c));
        }
        return false;
    }
}
