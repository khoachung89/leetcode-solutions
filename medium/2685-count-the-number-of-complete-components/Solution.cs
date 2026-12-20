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

    public int CountCompleteComponents(int n, int[][] edges)
    {
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        foreach (var e in edges)
        {
            int ra = Find(e[0]), rb = Find(e[1]);
            if (ra != rb) parent[ra] = rb;
        }
        var vertices = new int[n];
        var edgeCount = new int[n];
        for (int v = 0; v < n; v++) vertices[Find(v)]++;
        foreach (var e in edges) edgeCount[Find(e[0])]++;
        // A component with v vertices is complete when it has v * (v - 1) / 2 edges.
        int count = 0;
        for (int r = 0; r < n; r++)
            if (vertices[r] > 0 && edgeCount[r] == vertices[r] * (vertices[r] - 1) / 2) count++;
        return count;
    }
}
