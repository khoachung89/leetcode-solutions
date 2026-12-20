public class Solution
{
    public int[] FindRedundantConnection(int[][] edges)
    {
        var parent = new int[edges.Length + 1]; // nodes are 1..n and there are n edges
        for (int i = 0; i < parent.Length; i++) parent[i] = i;

        int Find(int x)
        {
            while (parent[x] != x)
            {
                parent[x] = parent[parent[x]]; // path halving
                x = parent[x];
            }
            return x;
        }

        foreach (var e in edges)
        {
            int ru = Find(e[0]), rv = Find(e[1]);
            if (ru == rv) return new[] { e[0], e[1] }; // already connected: this edge closes the cycle
            parent[ru] = rv;
        }
        return Array.Empty<int>();
    }
}
