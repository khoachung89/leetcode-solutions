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

    public long CountPairs(int n, int[][] edges)
    {
        parent = new int[n];
        var size = new int[n];
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
        foreach (var e in edges)
        {
            int ra = Find(e[0]), rb = Find(e[1]);
            if (ra == rb) continue;
            if (size[ra] < size[rb]) (ra, rb) = (rb, ra);
            parent[rb] = ra;
            size[ra] += size[rb];
        }
        // each component pairs with every node not yet counted
        long pairs = 0;
        long remaining = n;
        for (int v = 0; v < n; v++)
        {
            if (parent[v] == v)
            {
                remaining -= size[v];
                pairs += size[v] * remaining;
            }
        }
        return pairs;
    }
}
