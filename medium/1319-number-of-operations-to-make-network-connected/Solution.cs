public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }

    public int MakeConnected(int n, int[][] connections)
    {
        // A connected network of n computers needs at least n - 1 cables.
        if (connections.Length < n - 1) return -1;
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int components = n;
        foreach (var e in connections)
        {
            int ru = Find(e[0]), rv = Find(e[1]);
            if (ru != rv)
            {
                parent[ru] = rv;
                components--;
            }
        }
        // Each move joins two components; spare cables are guaranteed by the check above.
        return components - 1;
    }
}
