public class Solution
{
    public IList<int> EventualSafeNodes(int[][] graph)
    {
        int n = graph.Length;
        var outDeg = new int[n];
        var preds = new List<int>[n]; // reversed edges
        for (int u = 0; u < n; u++) preds[u] = new List<int>();
        for (int u = 0; u < n; u++)
        {
            outDeg[u] = graph[u].Length;
            foreach (int v in graph[u]) preds[v].Add(u);
        }
        // Peel terminal nodes off like a topological sort on the reversed graph.
        var queue = new Queue<int>();
        for (int u = 0; u < n; u++) if (outDeg[u] == 0) queue.Enqueue(u);
        var safe = new bool[n];
        while (queue.Count > 0)
        {
            int v = queue.Dequeue();
            safe[v] = true;
            foreach (int u in preds[v])
            {
                if (--outDeg[u] == 0) queue.Enqueue(u); // every edge of u leads to a safe node
            }
        }
        var result = new List<int>();
        for (int u = 0; u < n; u++) if (safe[u]) result.Add(u);
        return result;
    }
}
