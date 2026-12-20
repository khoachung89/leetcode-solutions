public class Solution
{
    public int[] FindRedundantDirectedConnection(int[][] edges)
    {
        int n = edges.Length;
        var parentOf = new int[n + 1];
        int[] first = null, second = null; // the two edges into a node with two parents, if any
        foreach (var e in edges)
        {
            if (parentOf[e[1]] != 0)
            {
                first = new[] { parentOf[e[1]], e[1] };
                second = new[] { e[0], e[1] };
            }
            else parentOf[e[1]] = e[0];
        }

        var root = new int[n + 1]; // union-find over the edges, skipping `second`
        for (int i = 0; i <= n; i++) root[i] = i;
        int Find(int x)
        {
            while (root[x] != x)
            {
                root[x] = root[root[x]]; // path halving
                x = root[x];
            }
            return x;
        }

        foreach (var e in edges)
        {
            if (second != null && e[0] == second[0] && e[1] == second[1]) continue;
            int ru = Find(e[0]), rv = Find(e[1]);
            if (ru == rv) return first ?? new[] { e[0], e[1] }; // this edge closes a cycle
            root[rv] = ru;
        }
        return second; // no cycle without `second`, so `second` is the extra edge
    }
}
