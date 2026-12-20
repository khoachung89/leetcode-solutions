public class Solution
{
    public bool ValidPath(int n, int[][] edges, int source, int destination)
    {
        // Union-Find: two vertices are connected iff they end up with the same root
        var parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int Find(int x)
        {
            while (parent[x] != x)
            {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        }
        foreach (var e in edges)
        {
            int ru = Find(e[0]), rv = Find(e[1]);
            if (ru != rv) parent[ru] = rv;
        }
        return Find(source) == Find(destination);
    }
}
