public class Solution
{
    public int[] BaseUnitConversion(int[][] conversions)
    {
        const long MOD = 1_000_000_007;
        int n = conversions.Length + 1;
        var adj = new List<(int To, int Factor)>[n];
        for (int i = 0; i < n; i++) adj[i] = new List<(int, int)>();
        foreach (var c in conversions) adj[c[0]].Add((c[1], c[2]));
        // one unit of type 0 equals ans[i] units of type i
        var ans = new int[n];
        ans[0] = 1;
        var queue = new Queue<int>();
        queue.Enqueue(0);
        while (queue.Count > 0)
        {
            int u = queue.Dequeue();
            foreach (var (v, f) in adj[u])
            {
                ans[v] = (int)((long)ans[u] * f % MOD);
                queue.Enqueue(v);
            }
        }
        return ans;
    }
}
