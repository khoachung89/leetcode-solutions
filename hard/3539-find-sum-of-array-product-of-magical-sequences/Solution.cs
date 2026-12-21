public class Solution
{
    private const long MOD = 1_000_000_007;

    private static long PowMod(long a, long e)
    {
        long r = 1;
        a %= MOD;
        while (e > 0)
        {
            if ((e & 1) == 1) r = r * a % MOD;
            a = a * a % MOD;
            e >>= 1;
        }
        return r;
    }

    public int MagicalSum(int m, int k, int[] nums)
    {
        var fact = new long[m + 1];
        var invFact = new long[m + 1];
        fact[0] = 1;
        for (int i = 1; i <= m; i++) fact[i] = fact[i - 1] * i % MOD;
        for (int i = 0; i <= m; i++) invFact[i] = PowMod(fact[i], MOD - 2);
        // dp[used, carry, bits] = sum of prod(nums[i]^c_i / c_i!)
        var dp = new long[m + 1, m + 1, k + 1];
        dp[0, 0, 0] = 1;
        var weight = new long[m + 1];
        foreach (int x in nums)
        {
            long pw = 1;
            weight[0] = 1;
            for (int c = 1; c <= m; c++)
            {
                pw = pw * x % MOD;
                weight[c] = pw * invFact[c] % MOD;
            }
            var ndp = new long[m + 1, m + 1, k + 1];
            for (int used = 0; used <= m; used++)
                for (int carry = 0; carry <= m; carry++)
                    for (int bits = 0; bits <= k; bits++)
                    {
                        long val = dp[used, carry, bits];
                        if (val == 0) continue;
                        for (int c = 0; used + c <= m; c++)
                        {
                            int total = carry + c;
                            int nb = bits + (total & 1);
                            if (nb > k) continue;
                            ndp[used + c, total >> 1, nb] = (ndp[used + c, total >> 1, nb] + val * weight[c]) % MOD;
                        }
                    }
            dp = ndp;
        }
        long ans = 0;
        for (int carry = 0; carry <= m; carry++)
            for (int bits = 0; bits <= k; bits++)
                if (bits + System.Numerics.BitOperations.PopCount((uint)carry) == k)
                    ans = (ans + dp[m, carry, bits]) % MOD;
        return (int)(ans * fact[m] % MOD);
    }
}
