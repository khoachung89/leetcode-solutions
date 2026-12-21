public class Solution
{
    public int AssignEdgeWeights(int[][] edges)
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
        var depth = new int[n + 1];
        Array.Fill(depth, -1);
        depth[1] = 0;
        var queue = new Queue<int>();
        queue.Enqueue(1);
        int maxDepth = 0;
        while (queue.Count > 0)
        {
            int u = queue.Dequeue();
            maxDepth = Math.Max(maxDepth, depth[u]);
            foreach (int v in adj[u])
            {
                if (depth[v] >= 0) continue;
                depth[v] = depth[u] + 1;
                queue.Enqueue(v);
            }
        }
        // Free choice on all edges but one; the last edge fixes the parity.
        long result = 1, b = 2;
        for (int e = maxDepth - 1; e > 0; e >>= 1)
        {
            if ((e & 1) == 1) result = result * b % MOD;
            b = b * b % MOD;
        }
        return (int)result;
    }
}
