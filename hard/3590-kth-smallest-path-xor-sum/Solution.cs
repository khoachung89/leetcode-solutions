public class Solution
{
    public int[] KthSmallest(int[] par, int[] vals, int[][] queries)
    {
        int n = par.Length;
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        for (int v = 1; v < n; v++) children[par[v]].Add(v);

        // path XOR from the root, preorder (each subtree is a contiguous block) and subtree sizes
        var xr = new int[n];
        xr[0] = vals[0];
        var order = new int[n];
        int cntOrder = 0;
        var stack = new Stack<int>();
        stack.Push(0);
        while (stack.Count > 0)
        {
            int u = stack.Pop();
            order[cntOrder++] = u;
            foreach (int c in children[u])
            {
                xr[c] = xr[u] ^ vals[c];
                stack.Push(c);
            }
        }
        var tin = new int[n];
        for (int i = 0; i < n; i++) tin[order[i]] = i;
        var size = new int[n];
        Array.Fill(size, 1);
        for (int i = n - 1; i > 0; i--) size[par[order[i]]] += size[order[i]];
        var heavy = new int[n];
        Array.Fill(heavy, -1);
        for (int u = 0; u < n; u++)
        {
            int best = 0;
            foreach (int c in children[u])
                if (size[c] > best) { best = size[c]; heavy[u] = c; }
        }

        // compress the XOR values; a Fenwick tree marks which values are present
        var values = xr.Distinct().OrderBy(x => x).ToArray();
        int m = values.Length;
        var idx = new Dictionary<int, int>();
        for (int i = 0; i < m; i++) idx[values[i]] = i + 1;
        var comp = new int[n];
        for (int i = 0; i < n; i++) comp[i] = idx[xr[i]];
        var bit = new int[m + 1];
        var cnt = new int[m + 1];
        int top = 1;
        while (top * 2 <= m) top *= 2;

        void BitAdd(int i, int d) { for (; i <= m; i += i & -i) bit[i] += d; }
        void Add(int node) { int c = comp[node]; if (++cnt[c] == 1) BitAdd(c, 1); }
        void Remove(int node) { int c = comp[node]; if (--cnt[c] == 0) BitAdd(c, -1); }
        int Kth(int k)
        {
            int pos = 0;
            for (int step = top; step > 0; step >>= 1)
            {
                int nxt = pos + step;
                if (nxt <= m && bit[nxt] < k) { pos = nxt; k -= bit[nxt]; }
            }
            return pos < m ? values[pos] : -1;
        }

        var at = new List<(int qi, int k)>[n];
        for (int i = 0; i < n; i++) at[i] = new List<(int, int)>();
        for (int qi = 0; qi < queries.Length; qi++) at[queries[qi][0]].Add((qi, queries[qi][1]));
        var ans = new int[queries.Length];

        // small-to-large (sack): light children are solved and cleared first,
        // the heavy child keeps its values, then the light subtrees are added back
        var work = new Stack<(int u, bool keep, bool done)>();
        work.Push((0, true, false));
        while (work.Count > 0)
        {
            var (u, keep, done) = work.Pop();
            if (!done)
            {
                work.Push((u, keep, true));
                if (heavy[u] != -1) work.Push((heavy[u], true, false));
                foreach (int c in children[u])
                    if (c != heavy[u]) work.Push((c, false, false));
                continue;
            }
            foreach (int c in children[u])
            {
                if (c == heavy[u]) continue;
                for (int i = tin[c]; i < tin[c] + size[c]; i++) Add(order[i]);
            }
            Add(u);
            foreach (var (qi, k) in at[u]) ans[qi] = Kth(k);
            if (!keep)
                for (int i = tin[u]; i < tin[u] + size[u]; i++) Remove(order[i]);
        }
        return ans;
    }
}
