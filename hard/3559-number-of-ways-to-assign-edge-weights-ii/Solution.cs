public class Solution
{
    public int[] AssignEdgeWeights(int[][] edges, int[][] queries)
    {
        const long MOD = 1_000_000_007;
        int n = edges.Length + 1;
        var adj = new List<int>[n + 1];
        for (int i = 0; i <= n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        int LOG = 1;
        while ((1 << LOG) < n + 1) LOG++;
        var up = new int[LOG][];
        for (int k = 0; k < LOG; k++)
        {
            up[k] = new int[n + 1];
            Array.Fill(up[k], 1);
        }
        var depth = new int[n + 1];
        var seen = new bool[n + 1];
        seen[1] = true;
        var stack = new Stack<int>();
        stack.Push(1);
        while (stack.Count > 0)
        {
            int u = stack.Pop();
            foreach (int v in adj[u])
            {
                if (seen[v]) continue;
                seen[v] = true;
                up[0][v] = u;
                depth[v] = depth[u] + 1;
                stack.Push(v);
            }
        }
        for (int k = 1; k < LOG; k++)
            for (int v = 1; v <= n; v++) up[k][v] = up[k - 1][up[k - 1][v]];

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

        var pow2 = new long[n + 1];
        pow2[0] = 1;
        for (int i = 1; i <= n; i++) pow2[i] = pow2[i - 1] * 2 % MOD;
        var ans = new int[queries.Length];
        for (int i = 0; i < queries.Length; i++)
        {
            int u = queries[i][0], v = queries[i][1];
            int length = depth[u] + depth[v] - 2 * depth[Lca(u, v)];
            ans[i] = length > 0 ? (int)pow2[length - 1] : 0;
        }
        return ans;
    }
}
