public class Solution
{
    public int TotalBeauty(int[] nums)
    {
        const long MOD = 1_000_000_007;
        int mx = nums.Max();
        // divisors of every distinct value
        var divs = new Dictionary<int, List<int>>();
        foreach (int v in nums)
        {
            if (divs.ContainsKey(v)) continue;
            var ds = new List<int>();
            for (int d = 1; d * d <= v; d++)
            {
                if (v % d == 0)
                {
                    ds.Add(d);
                    if (d * d != v) ds.Add(v / d);
                }
            }
            divs[v] = ds;
        }
        // seq[d] = values divisible by d, divided by d, in array order
        var seq = new List<int>[mx + 1];
        for (int d = 0; d <= mx; d++) seq[d] = new List<int>();
        foreach (int v in nums) foreach (int d in divs[v]) seq[d].Add(v / d);
        // cnt[d] = number of strictly increasing subsequences whose elements are all multiples of d
        var cnt = new long[mx + 1];
        for (int d = 1; d <= mx; d++)
        {
            var s = seq[d];
            if (s.Count == 0) continue;
            int m = mx / d;
            var tree = new long[m + 1];
            long total = 0;
            foreach (int w in s)
            {
                long c = 1;
                for (int i = w - 1; i > 0; i -= i & -i) c = (c + tree[i]) % MOD;
                total = (total + c) % MOD;
                for (int i = w; i <= m; i += i & -i) tree[i] = (tree[i] + c) % MOD;
            }
            cnt[d] = total;
        }
        // exact[d] = subsequences whose GCD is exactly d (inclusion-exclusion from the top)
        var exact = new long[mx + 1];
        long ans = 0;
        for (int d = mx; d >= 1; d--)
        {
            long e = cnt[d];
            for (int k = 2 * d; k <= mx; k += d) e = (e - exact[k] + MOD) % MOD;
            exact[d] = e;
            ans = (ans + d * e) % MOD;
        }
        return (int)ans;
    }
}
