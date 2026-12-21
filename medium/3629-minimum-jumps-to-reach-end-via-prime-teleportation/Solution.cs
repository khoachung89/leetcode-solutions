public class Solution
{
    public int MinJumps(int[] nums)
    {
        int n = nums.Length;
        if (n == 1) return 0;
        int mx = nums.Max();
        // smallest prime factor sieve
        var spf = new int[mx + 1];
        for (int i = 0; i <= mx; i++) spf[i] = i;
        for (int i = 2; (long)i * i <= mx; i++)
        {
            if (spf[i] != i) continue;
            for (int j = i * i; j <= mx; j += i) if (spf[j] == j) spf[j] = i;
        }
        // prime -> indices whose value it divides
        var holders = new Dictionary<int, List<int>>();
        for (int idx = 0; idx < n; idx++)
        {
            int v = nums[idx];
            while (v > 1)
            {
                int p = spf[v];
                if (!holders.TryGetValue(p, out var list)) holders[p] = list = new List<int>();
                list.Add(idx);
                while (v % p == 0) v /= p;
            }
        }
        var dist = new int[n];
        Array.Fill(dist, -1);
        dist[0] = 0;
        var q = new Queue<int>();
        q.Enqueue(0);
        var nxt = new List<int>();
        while (q.Count > 0)
        {
            int u = q.Dequeue();
            int d = dist[u] + 1;
            nxt.Clear();
            nxt.Add(u - 1);
            nxt.Add(u + 1);
            int val = nums[u];
            if (val > 1 && spf[val] == val && holders.TryGetValue(val, out var jumps))
            {
                nxt.AddRange(jumps);
                holders.Remove(val); // each prime's list is used once
            }
            foreach (int w in nxt)
            {
                if (w >= 0 && w < n && dist[w] == -1)
                {
                    dist[w] = d;
                    if (w == n - 1) return d;
                    q.Enqueue(w);
                }
            }
        }
        return dist[n - 1];
    }
}
