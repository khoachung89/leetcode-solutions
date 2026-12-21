public class Solution
{
    private const long MOD = 1_000_000_007L;

    public int CountValidSequences(int n, int k)
    {
        // All sequences of k positive parts summing to n: C(n-1, k-1) (stars and bars).
        // The product is odd only when every part is odd; write part = 2a + 1 with a >= 0,
        // then sum(a) = (n - k) / 2, giving C((n-k)/2 + k - 1, k - 1) when n - k is even.
        var fact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        var inv = new long[n + 1];
        inv[n] = Power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;

        long Comb(int a, int b) => b < 0 || b > a ? 0 : fact[a] * inv[b] % MOD * inv[a - b] % MOD;

        long total = Comb(n - 1, k - 1);
        long odd = (n - k) % 2 == 0 ? Comb((n - k) / 2 + k - 1, k - 1) : 0;
        return (int)(((total - odd) % MOD + MOD) % MOD);
    }

    private static long Power(long b, long e)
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
}
