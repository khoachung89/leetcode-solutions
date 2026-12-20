public class Solution
{
    public IList<bool> CheckIfPrerequisite(int numCourses, int[][] prerequisites, int[][] queries)
    {
        int n = numCourses;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        var indeg = new int[n];
        foreach (var p in prerequisites)
        {
            adj[p[0]].Add(p[1]);
            indeg[p[1]]++;
        }
        // pre[v, u] is true when u is a (direct or indirect) prerequisite of v.
        var pre = new bool[n, n];
        var queue = new Queue<int>();
        for (int u = 0; u < n; u++) if (indeg[u] == 0) queue.Enqueue(u);
        while (queue.Count > 0)
        {
            int u = queue.Dequeue(); // every prerequisite of u is already known
            foreach (int v in adj[u])
            {
                pre[v, u] = true;
                for (int w = 0; w < n; w++) if (pre[u, w]) pre[v, w] = true; // u's prerequisites are v's too
                if (--indeg[v] == 0) queue.Enqueue(v);
            }
        }
        var result = new List<bool>(queries.Length);
        foreach (var q in queries) result.Add(pre[q[1], q[0]]);
        return result;
    }
}
