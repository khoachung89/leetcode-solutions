public class Solution
{
    public int[] FindMedian(int n, int[][] edges, int[][] queries)
    {
        var adj = new List<(int to, int w)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2]));
            adj[e[1]].Add((e[0], e[2]));
        }

        // root the tree at 0: parent, node depth and weighted depth (distance from the root)
        var parent = new int[n];
        var depth = new int[n];
        var dist = new long[n];
        var seen = new bool[n];
        seen[0] = true;
        var stack = new Stack<int>();
        stack.Push(0);
        while (stack.Count > 0)
        {
            int u = stack.Pop();
            foreach (var (v, w) in adj[u])
            {
                if (seen[v]) continue;
                seen[v] = true;
                parent[v] = u;
                depth[v] = depth[u] + 1;
                dist[v] = dist[u] + w;
                stack.Push(v);
            }
        }

        // up[j][v] is the 2^j-th ancestor of v (the root points to itself)
        int LOG = 1;
        while ((1 << LOG) <= n) LOG++;
        var up = new int[LOG][];
        up[0] = parent;
        for (int j = 1; j < LOG; j++)
        {
            up[j] = new int[n];
            for (int v = 0; v < n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
        }

        int Lca(int a, int b)
        {
            if (depth[a] < depth[b]) (a, b) = (b, a);
            int diff = depth[a] - depth[b];
            for (int j = 0; diff > 0; j++, diff >>= 1)
                if ((diff & 1) != 0) a = up[j][a];
            if (a == b) return a;
            for (int j = LOG - 1; j >= 0; j--)
            {
                if (up[j][a] != up[j][b])
                {
                    a = up[j][a];
                    b = up[j][b];
                }
            }
            return parent[a];
        }

        var ans = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int u = queries[q][0], v = queries[q][1];
            if (u == v)
            {
                ans[q] = u;
                continue;
            }
            int c = Lca(u, v);
            long total = dist[u] + dist[v] - 2 * dist[c];
            if (2 * (dist[u] - dist[c]) >= total)
            {
                // the median lies on the way up from u to c: climb while still below half
                int cur = u;
                for (int j = LOG - 1; j >= 0; j--)
                {
                    int nxt = up[j][cur];
                    if (depth[nxt] >= depth[c] && 2 * (dist[u] - dist[nxt]) < total) cur = nxt;
                }
                ans[q] = parent[cur];
            }
            else
            {
                // the median lies on the way down from c to v: climb from v while still at or above half
                long du = dist[u] - dist[c];
                int cur = v;
                for (int j = LOG - 1; j >= 0; j--)
                {
                    int nxt = up[j][cur];
                    if (depth[nxt] > depth[c] && 2 * (du + dist[nxt] - dist[c]) >= total) cur = nxt;
                }
                ans[q] = cur;
            }
        }
        return ans;
    }
}
