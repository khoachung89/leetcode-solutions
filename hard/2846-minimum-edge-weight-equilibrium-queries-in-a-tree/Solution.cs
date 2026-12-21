public class Solution
{
    public int[] MinOperationsQueries(int n, int[][] edges, int[][] queries)
    {
        const int W = 27; // weights are 1..26
        int LOG = 1;
        while ((1 << LOG) <= n) LOG++;
        var adj = new List<(int to, int w)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var e in edges)
        {
            adj[e[0]].Add((e[1], e[2]));
            adj[e[1]].Add((e[0], e[2]));
        }
        // cnt[v, w]: edges of weight w on the path root -> v
        var cnt = new int[n, W];
        var depth = new int[n];
        var up = new int[LOG][];
        for (int j = 0; j < LOG; j++) up[j] = new int[n];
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
                depth[v] = depth[u] + 1;
                up[0][v] = u;
                for (int x = 0; x < W; x++) cnt[v, x] = cnt[u, x];
                cnt[v, w]++;
                stack.Push(v);
            }
        }
        for (int j = 1; j < LOG; j++)
            for (int v = 0; v < n; v++) up[j][v] = up[j - 1][up[j - 1][v]];

        int Lca(int a, int b)
        {
            if (depth[a] < depth[b]) (a, b) = (b, a);
            int diff = depth[a] - depth[b];
            for (int j = 0; diff > 0; j++, diff >>= 1)
                if ((diff & 1) == 1) a = up[j][a];
            if (a == b) return a;
            for (int j = LOG - 1; j >= 0; j--)
            {
                if (up[j][a] != up[j][b])
                {
                    a = up[j][a];
                    b = up[j][b];
                }
            }
            return up[0][a];
        }

        var ans = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int a = queries[q][0], b = queries[q][1];
            int c = Lca(a, b);
            int length = depth[a] + depth[b] - 2 * depth[c];
            int best = 0;
            for (int w = 1; w < W; w++)
                best = Math.Max(best, cnt[a, w] + cnt[b, w] - 2 * cnt[c, w]);
            ans[q] = length - best;
        }
        return ans;
    }
}
