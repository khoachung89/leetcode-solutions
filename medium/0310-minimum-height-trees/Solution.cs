public class Solution
{
    public IList<int> FindMinHeightTrees(int n, int[][] edges)
    {
        if (n <= 2) return Enumerable.Range(0, n).ToList();
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        var degree = new int[n];
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
            degree[e[0]]++;
            degree[e[1]]++;
        }

        // Peel the tree layer by layer from its leaves; the last 1 or 2 nodes are the centres.
        var leaves = new List<int>();
        for (int v = 0; v < n; v++) if (degree[v] == 1) leaves.Add(v);
        int remaining = n;
        while (remaining > 2)
        {
            remaining -= leaves.Count;
            var nextLeaves = new List<int>();
            foreach (int leaf in leaves)
                foreach (int nb in adj[leaf])
                    if (--degree[nb] == 1) nextLeaves.Add(nb);
            leaves = nextLeaves;
        }
        return leaves;
    }
}
