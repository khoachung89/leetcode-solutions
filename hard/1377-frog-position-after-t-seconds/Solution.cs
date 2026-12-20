public class Solution
{
    public double FrogPosition(int n, int[][] edges, int t, int target)
    {
        var adj = new List<int>[n + 1];
        for (int i = 0; i <= n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        // BFS from vertex 1 records each vertex's depth and the probability of reaching it.
        var prob = new double[n + 1];
        var depth = new int[n + 1];
        Array.Fill(depth, -1);
        prob[1] = 1.0;
        depth[1] = 0;
        var queue = new Queue<int>();
        queue.Enqueue(1);
        while (queue.Count > 0)
        {
            int u = queue.Dequeue();
            var kids = adj[u].Where(v => depth[v] == -1).ToList();
            foreach (int v in kids)
            {
                depth[v] = depth[u] + 1;
                prob[v] = prob[u] / kids.Count;
                queue.Enqueue(v);
            }
        }
        int d = depth[target];
        if (d > t) return 0.0;
        if (d == t) return prob[target];
        // Arrived early: the frog stays only if it has nowhere new to jump.
        bool hasChild = adj[target].Any(v => depth[v] > d);
        return hasChild ? 0.0 : prob[target];
    }
}
