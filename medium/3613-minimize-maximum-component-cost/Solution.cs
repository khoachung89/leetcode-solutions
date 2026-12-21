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

    public int MinCost(int n, int[][] edges, int k)
    {
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        // Kruskal: add the cheapest useful edges until at most k components remain.
        int comps = n;
        if (comps <= k) return 0;
        foreach (var e in edges.OrderBy(e => e[2]))
        {
            int ru = Find(e[0]), rv = Find(e[1]);
            if (ru == rv) continue;
            parent[ru] = rv;
            comps--;
            if (comps <= k) return e[2];
        }
        return 0;
    }
}
