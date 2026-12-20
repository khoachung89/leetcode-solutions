public class Solution
{
    public int CheckWays(int[][] pairs)
    {
        var adj = new Dictionary<int, HashSet<int>>(); // node -> every node it is paired with
        void Link(int a, int b)
        {
            if (!adj.TryGetValue(a, out var set)) adj[a] = set = new HashSet<int>();
            set.Add(b);
        }
        foreach (var p in pairs) { Link(p[0], p[1]); Link(p[1], p[0]); }
        int n = adj.Count;
        // The root is related to every other node.
        int root = -1;
        foreach (var kv in adj)
            if (kv.Value.Count == n - 1) { root = kv.Key; break; }
        if (root == -1) return 0;
        int ways = 1;
        foreach (var kv in adj)
        {
            int v = kv.Key;
            if (v == root) continue;
            var nbrs = kv.Value;
            int deg = nbrs.Count;
            // The parent is the closest ancestor: the related node with the smallest degree >= deg.
            int parent = -1, parentDeg = int.MaxValue;
            foreach (int u in nbrs)
            {
                int d = adj[u].Count;
                if (d >= deg && d < parentDeg) { parent = u; parentDeg = d; }
            }
            if (parent == -1) return 0;
            // Everything related to v must also be related to its parent.
            var pSet = adj[parent];
            foreach (int u in nbrs)
                if (u != parent && !pSet.Contains(u)) return 0;
            if (parentDeg == deg) ways = 2; // v and its parent could swap places
        }
        return ways;
    }
}
