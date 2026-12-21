public class Solution
{
    private int[] parent = Array.Empty<int>();
    private int[] parity = Array.Empty<int>(); // parity of the path weight from a node to its parent

    public int NumberOfEdgesAdded(int n, int[][] edges)
    {
        parent = new int[n];
        parity = new int[n];
        var size = new int[n];
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
        int added = 0;
        foreach (var e in edges)
        {
            int u = e[0], v = e[1], w = e[2];
            int ru = Find(u), rv = Find(v);
            int pu = parity[u], pv = parity[v]; // a root's parity is 0
            if (ru == rv)
            {
                if ((pu ^ pv) == w) added++; // the new cycle has even weight
                continue;
            }
            if (size[ru] < size[rv])
            {
                (ru, rv) = (rv, ru);
                (pu, pv) = (pv, pu);
            }
            parent[rv] = ru;
            parity[rv] = pu ^ pv ^ w;
            size[ru] += size[rv];
            added++;
        }
        return added;
    }

    // returns the root; afterwards parity[x] is x's parity relative to the root
    private int Find(int x)
    {
        var path = new List<int>();
        while (parent[x] != x)
        {
            path.Add(x);
            x = parent[x];
        }
        int acc = 0;
        for (int i = path.Count - 1; i >= 0; i--)
        {
            int node = path[i]; // nodes closest to the root first
            acc ^= parity[node];
            parity[node] = acc;
            parent[node] = x;
        }
        return x;
    }
}
