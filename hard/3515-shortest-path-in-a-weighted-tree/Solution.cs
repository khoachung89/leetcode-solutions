public class Solution
{
    public int[] TreeQueries(int n, int[][] edges, int[][] queries)
    {
        var adj = new List<(int to, int w)>[n + 1];
        for (int i = 0; i <= n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2]));
            adj[e[1]].Add((e[0], e[2]));
        }

        // iterative DFS from the root: Euler entry/exit times and parents
        var tin = new int[n + 1];
        var tout = new int[n + 1];
        var parent = new int[n + 1];
        var weight = new long[n + 1]; // weight of the edge from a node up to its parent
        int timer = 0;
        var stack = new Stack<(int u, int p, bool done)>();
        stack.Push((1, 0, false));
        while (stack.Count > 0)
        {
            var (u, p, done) = stack.Pop();
            if (done) { tout[u] = timer; continue; }
            tin[u] = ++timer;
            parent[u] = p;
            stack.Push((u, p, true));
            foreach (var (v, w) in adj[u])
            {
                if (v == p) continue;
                weight[v] = w;
                stack.Push((v, u, false));
            }
        }

        // Fenwick tree over Euler positions: range add, point query
        var bit = new long[n + 2];
        void Add(int i, long delta)
        {
            for (; i <= n; i += i & -i) bit[i] += delta;
        }
        long Point(int i)
        {
            long s = 0;
            for (; i > 0; i -= i & -i) s += bit[i];
            return s;
        }
        void AddSubtree(int v, long delta)
        {
            Add(tin[v], delta);
            Add(tout[v] + 1, -delta);
        }
        for (int v = 2; v <= n; v++) AddSubtree(v, weight[v]); // every node below v pays this edge

        var answer = new List<int>();
        foreach (var q in queries)
        {
            if (q[0] == 1)
            {
                int u = q[1], v = q[2], w = q[3];
                int child = parent[v] == u ? v : u;
                AddSubtree(child, w - weight[child]);
                weight[child] = w;
            }
            else
            {
                answer.Add((int)Point(tin[q[1]]));
            }
        }
        return answer.ToArray();
    }
}
