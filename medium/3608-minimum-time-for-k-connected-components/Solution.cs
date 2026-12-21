public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public int MinTime(int n, int[][] edges, int k)
    {
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        // Add edges back from the latest removal time down. The first edge whose
        // merge would leave fewer than k components must be removed, so the answer
        // is its time.
        var sorted = edges.OrderByDescending(e => e[2]).ToArray();
        int comps = n;
        foreach (var e in sorted)
        {
            int ru = Find(e[0]), rv = Find(e[1]);
            if (ru == rv) continue;
            if (comps - 1 < k) return e[2];
            parent[ru] = rv;
            comps--;
        }
        return 0;
    }
}
