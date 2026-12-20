public class Solution
{
    public int[] CountPairs(int n, int[][] edges, int[] queries)
    {
        var deg = new int[n + 1];
        var shared = new Dictionary<long, int>(); // key u * (n + 1) + v with u < v -> parallel edges
        foreach (var e in edges)
        {
            deg[e[0]]++;
            deg[e[1]]++;
            int u = Math.Min(e[0], e[1]), v = Math.Max(e[0], e[1]);
            long key = (long)u * (n + 1) + v;
            shared[key] = shared.GetValueOrDefault(key) + 1;
        }
        var sortedDeg = new int[n];
        Array.Copy(deg, 1, sortedDeg, 0, n);
        Array.Sort(sortedDeg);

        var ans = new int[queries.Length];
        for (int qi = 0; qi < queries.Length; qi++)
        {
            int q = queries[qi];
            // Pairs whose degree sum exceeds q (two pointers on sorted degrees).
            int total = 0;
            int lo = 0, hi = n - 1;
            while (lo < hi)
            {
                if (sortedDeg[lo] + sortedDeg[hi] > q)
                {
                    total += hi - lo; // every lo' in [lo, hi) pairs with hi
                    hi--;
                }
                else
                {
                    lo++;
                }
            }
            // Connected pairs counted their shared edges twice: fix those that drop to <= q.
            foreach (var kv in shared)
            {
                int u = (int)(kv.Key / (n + 1)), v = (int)(kv.Key % (n + 1));
                int s = deg[u] + deg[v];
                if (s > q && s - kv.Value <= q) total--;
            }
            ans[qi] = total;
        }
        return ans;
    }
}
