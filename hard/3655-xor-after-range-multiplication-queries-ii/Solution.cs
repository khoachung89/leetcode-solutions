public class Solution
{
    const long MOD = 1_000_000_007;

    static long PowMod(long b, long e)
    {
        long r = 1;
        b %= MOD;
        while (e > 0)
        {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return r;
    }

    public int XorAfterQueries(int[] nums, int[][] queries)
    {
        int n = nums.Length;
        var a = new long[n];
        for (int i = 0; i < n; i++) a[i] = nums[i] % MOD;
        int block = Math.Max(1, (int)Math.Sqrt(n));
        var small = new Dictionary<int, List<(int l, int r, long v)>>(); // step k -> queries
        foreach (var q in queries)
        {
            int l = q[0], r = q[1], k = q[2];
            long v = q[3];
            if (k >= block)
            {
                for (int idx = l; idx <= r; idx += k) a[idx] = a[idx] * v % MOD;
            }
            else
            {
                if (!small.TryGetValue(k, out var list)) small[k] = list = new List<(int, int, long)>();
                list.Add((l, r, v));
            }
        }
        foreach (var (k, qs) in small)
        {
            // multiplicative difference array along each residue chain of step k
            var diff = new long[n];
            Array.Fill(diff, 1L);
            foreach (var (l, r, v) in qs)
            {
                diff[l] = diff[l] * v % MOD;
                long stop = l + (long)((r - l) / k) * k + k;
                if (stop < n) diff[stop] = diff[stop] * PowMod(v, MOD - 2) % MOD;
            }
            for (int i = 0; i < n; i++)
            {
                if (i >= k) diff[i] = diff[i] * diff[i - k] % MOD;
                if (diff[i] != 1) a[i] = a[i] * diff[i] % MOD;
            }
        }
        long ans = 0;
        foreach (var x in a) ans ^= x;
        return (int)ans;
    }
}
