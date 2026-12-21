public class Solution
{
    private int[] fw = Array.Empty<int>();
    private int size;

    private void Add(int i, int val)
    {
        for (i++; i <= size; i += i & -i) fw[i] ^= val;
    }

    private int Query(int i)
    {
        int r = 0;
        for (i++; i > 0; i -= i & -i) r ^= fw[i];
        return r;
    }

    public IList<bool> PalindromePath(int n, int[][] edges, string s, string[] queries)
    {
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges)
        {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }
        int LOG = 1;
        while ((1 << LOG) < n) LOG++;
        var up = new int[LOG][];
        for (int j = 0; j < LOG; j++) up[j] = new int[n];
        var depth = new int[n];
        var tin = new int[n];
        var tout = new int[n];
        // iterative DFS from root 0: parent, depth, Euler entry/exit times
        int timer = 0;
        var stack = new Stack<(int u, int p, bool done)>();
        stack.Push((0, 0, false));
        while (stack.Count > 0)
        {
            var (u, p, done) = stack.Pop();
            if (done)
            {
                tout[u] = timer - 1;
                continue;
            }
            up[0][u] = p;
            tin[u] = timer++;
            stack.Push((u, p, true));
            foreach (int v in adj[u])
            {
                if (v != p)
                {
                    depth[v] = depth[u] + 1;
                    stack.Push((v, u, false));
                }
            }
        }
        for (int j = 1; j < LOG; j++)
            for (int v = 0; v < n; v++) up[j][v] = up[j - 1][up[j - 1][v]];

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
            return up[0][a];
        }

        // Fenwick tree of XOR differences: point query at tin[x] = mask of root -> x path
        size = n + 1;
        fw = new int[n + 2];
        void ToggleSubtree(int u, int mask)
        {
            Add(tin[u], mask);
            Add(tout[u] + 1, mask);
        }

        var chars = s.ToCharArray();
        for (int u = 0; u < n; u++) ToggleSubtree(u, 1 << (chars[u] - 'a'));

        var ans = new List<bool>();
        foreach (var q in queries)
        {
            var parts = q.Split(' ');
            if (parts[0] == "update")
            {
                int u = int.Parse(parts[1]);
                char c = parts[2][0];
                if (chars[u] != c)
                {
                    ToggleSubtree(u, (1 << (chars[u] - 'a')) ^ (1 << (c - 'a')));
                    chars[u] = c;
                }
            }
            else
            {
                int u = int.Parse(parts[1]), v = int.Parse(parts[2]);
                int w = Lca(u, v);
                int mask = Query(tin[u]) ^ Query(tin[v]) ^ (1 << (chars[w] - 'a'));
                ans.Add((mask & (mask - 1)) == 0);
            }
        }
        return ans;
    }
}
