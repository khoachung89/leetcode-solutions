public class Solution
{
    public long SubtreeInversionSum(int[][] edges, int[] nums, int k)
    {
        int n = nums.Length;
        var adj = new List<int>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<int>();
        foreach (var e in edges) { adj[e[0]].Add(e[1]); adj[e[1]].Add(e[0]); }
        var parent = new int[n];
        Array.Fill(parent, -1);
        var seen = new bool[n];
        var order = new List<int> { 0 };
        seen[0] = true;
        for (int i = 0; i < order.Count; i++) // BFS order: parents before children
        {
            int u = order[i];
            foreach (int v in adj[u])
                if (!seen[v]) { seen[v] = true; parent[v] = u; order.Add(v); }
        }
        int K = k + 1;
        // child[u][s * K + d]: sum of the children's best values when the sign from above is s
        // (0: +, 1: -) and the nearest inverted ancestor of u is d edges up (d = k: far enough).
        var child = new long[]?[n];
        long[] rootDp = new long[2 * K];
        for (int i = n - 1; i >= 0; i--)
        {
            int u = order[i];
            var cs = child[u] ?? new long[2 * K];
            var cur = new long[2 * K];
            for (int s = 0; s < 2; s++)
            {
                long val = s == 0 ? nums[u] : -nums[u];
                for (int d = 1; d <= k; d++)
                {
                    long keep = val + cs[s * K + Math.Min(d + 1, k)];
                    if (d == k) keep = Math.Max(keep, -val + cs[(1 - s) * K + 1]);
                    cur[s * K + d] = keep;
                }
            }
            child[u] = null;
            int p = parent[u];
            if (p >= 0)
            {
                var ps = child[p] ??= new long[2 * K];
                for (int j = 0; j < 2 * K; j++) ps[j] += cur[j];
            }
            else rootDp = cur;
        }
        return rootDp[k];
    }
}
