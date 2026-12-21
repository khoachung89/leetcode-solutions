public class Solution
{
    public int[][] ConstructGridLayout(int n, int[][] edges)
    {
        var graph = new List<int>[n];
        for (int i = 0; i < n; i++) graph[i] = new List<int>();
        foreach (var e in edges) { graph[e[0]].Add(e[1]); graph[e[1]].Add(e[0]); }
        var deg = new int[n];
        for (int i = 0; i < n; i++) deg[i] = graph[i].Count;
        // A node of smallest degree is a corner (or an end of a path).
        int start = 0;
        for (int v = 1; v < n; v++) if (deg[v] < deg[start]) start = v;
        var seen = new bool[n];
        seen[start] = true;
        var row = new List<int> { start };
        if (deg[start] == 1)
        {
            // The grid is a single path: walk it.
            while (row.Count < n)
            {
                int nxt = graph[row[^1]].First(v => !seen[v]);
                seen[nxt] = true;
                row.Add(nxt);
            }
            return new[] { row.ToArray() };
        }
        // First row: follow the border from this corner to the next corner,
        // always stepping to the unvisited neighbour of smallest degree.
        while (row.Count == 1 || deg[row[^1]] != deg[start])
        {
            int nxt = -1;
            foreach (int v in graph[row[^1]])
                if (!seen[v] && (nxt == -1 || deg[v] < deg[nxt])) nxt = v;
            seen[nxt] = true;
            row.Add(nxt);
        }
        var grid = new List<int[]> { row.ToArray() };
        // Every later row: each node's only unvisited neighbour is the one below it.
        int rows = n / row.Count;
        for (int r = 1; r < rows; r++)
        {
            var prev = grid[^1];
            var below = new int[prev.Length];
            for (int j = 0; j < prev.Length; j++)
            {
                int v = graph[prev[j]].First(w => !seen[w]);
                seen[v] = true;
                below[j] = v;
            }
            grid.Add(below);
        }
        return grid.ToArray();
    }
}
