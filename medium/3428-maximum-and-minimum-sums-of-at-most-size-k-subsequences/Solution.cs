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

    public int MinMaxSums(int[] nums, int k)
    {
        int n = nums.Length;
        var fact = new long[n + 1];
        var inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[n] = PowMod(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        long Comb(int a, int b) => fact[a] * inv[b] % MOD * inv[a - b] % MOD;

        // ways[c] = number of ways to pick at most k - 1 of c other elements.
        var ways = new long[n];
        for (int c = 0; c < n; c++)
        {
            long s = 0;
            for (int j = 0; j <= Math.Min(c, k - 1); j++) s = (s + Comb(c, j)) % MOD;
            ways[c] = s;
        }

        var a = (int[])nums.Clone();
        Array.Sort(a);
        long total = 0;
        for (int i = 0; i < n; i++)
        {
            // a[i] is the maximum when the others come from the i smaller elements,
            // and the minimum when they come from the n - 1 - i larger ones.
            total = (total + a[i] % MOD * ((ways[i] + ways[n - 1 - i]) % MOD)) % MOD;
        }
        return (int)total;
    }
}
