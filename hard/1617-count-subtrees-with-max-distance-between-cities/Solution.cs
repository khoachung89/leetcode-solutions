public class Solution
{
    public int[] CountSubgraphsForEachDiameter(int n, int[][] edges)
    {
        int inf = n; // longer than any path in a tree of n nodes
        var dist = new int[n, n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                dist[i, j] = i == j ? 0 : inf;
        foreach (var e in edges) dist[e[0] - 1, e[1] - 1] = dist[e[1] - 1, e[0] - 1] = 1;
        // Floyd-Warshall: n <= 15, so all-pairs distances are cheap.
        for (int k = 0; k < n; k++)
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++)
                    if (dist[i, k] + dist[k, j] < dist[i, j]) dist[i, j] = dist[i, k] + dist[k, j];

        var ans = new int[n - 1];
        var nodes = new List<int>();
        for (int mask = 1; mask < 1 << n; mask++)
        {
            nodes.Clear();
            for (int i = 0; i < n; i++) if (((mask >> i) & 1) == 1) nodes.Add(i);
            if (nodes.Count < 2) continue;
            // Inside a tree, k nodes with k - 1 edges among them are always connected.
            int inner = 0;
            foreach (var e in edges)
                if (((mask >> (e[0] - 1)) & 1) == 1 && ((mask >> (e[1] - 1)) & 1) == 1) inner++;
            if (inner != nodes.Count - 1) continue;
            // Paths in a tree are unique, so tree distance = distance inside the subtree.
            int diameter = 0;
            foreach (int a in nodes)
                foreach (int b in nodes)
                    diameter = Math.Max(diameter, dist[a, b]);
            ans[diameter - 1]++;
        }
        return ans;
    }
}
