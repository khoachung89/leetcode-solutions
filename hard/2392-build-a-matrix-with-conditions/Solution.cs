public class Solution
{
    public int[][] BuildMatrix(int k, int[][] rowConditions, int[][] colConditions)
    {
        int[] row = Topo(k, rowConditions);
        int[] col = Topo(k, colConditions);
        if (row == null || col == null) return new int[0][];
        var matrix = new int[k][];
        for (int i = 0; i < k; i++) matrix[i] = new int[k];
        for (int v = 1; v <= k; v++) matrix[row[v]][col[v]] = v;
        return matrix;
    }

    // Kahn's algorithm on 1..k; returns value -> position, or null on a cycle
    private static int[] Topo(int k, int[][] conditions)
    {
        var outEdges = new List<int>[k + 1];
        for (int v = 0; v <= k; v++) outEdges[v] = new List<int>();
        var indeg = new int[k + 1];
        foreach (var c in conditions)
        {
            outEdges[c[0]].Add(c[1]);
            indeg[c[1]]++;
        }
        var queue = new Queue<int>();
        for (int v = 1; v <= k; v++) if (indeg[v] == 0) queue.Enqueue(v);
        var pos = new int[k + 1];
        int placed = 0;
        while (queue.Count > 0)
        {
            int v = queue.Dequeue();
            pos[v] = placed++;
            foreach (int w in outEdges[v])
                if (--indeg[w] == 0) queue.Enqueue(w);
        }
        return placed == k ? pos : null;
    }
}
