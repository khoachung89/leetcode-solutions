public class Solution
{
    public int[] MinimumWeight(int[][] edges, int[][] queries)
    {
        int n = edges.Length + 1;
        var adj = new List<(int to, int w)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2]));
            adj[e[1]].Add((e[0], e[2]));
        }
        int LOG = 1;
        while ((1 << LOG) < n) LOG++;
        var up = new int[LOG][];
        for (int k = 0; k < LOG; k++) up[k] = new int[n];
        var depth = new int[n];
        var dist = new long[n]; // weighted distance from root 0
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
                up[0][v] = u;
                depth[v] = depth[u] + 1;
                dist[v] = dist[u] + w;
                stack.Push(v);
            }
        }
        for (int k = 1; k < LOG; k++)
            for (int v = 0; v < n; v++) up[k][v] = up[k - 1][up[k - 1][v]];

        int Lca(int a, int b)
        {
            if (depth[a] < depth[b]) (a, b) = (b, a);
            int diff = depth[a] - depth[b];
            for (int k = 0; diff > 0; k++, diff >>= 1)
                if ((diff & 1) == 1) a = up[k][a];
            if (a == b) return a;
            for (int k = LOG - 1; k >= 0; k--)
                if (up[k][a] != up[k][b]) { a = up[k][a]; b = up[k][b]; }
            return up[0][a];
        }
        long D(int a, int b) => dist[a] + dist[b] - 2 * dist[Lca(a, b)];

        // The three pairwise paths cover every edge of the connecting subtree exactly twice.
        var ans = new int[queries.Length];
        for (int i = 0; i < queries.Length; i++)
        {
            int a = queries[i][0], b = queries[i][1], c = queries[i][2];
            ans[i] = (int)((D(a, b) + D(a, c) + D(b, c)) / 2);
        }
        return ans;
    }
}
