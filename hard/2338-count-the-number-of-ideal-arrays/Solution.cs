public class Solution
{
    public int IdealArrays(int n, int maxValue)
    {
        const long MOD = 1_000_000_007;
        const int MAX_E = 14; // 2^14 > 10^4, so no prime exponent is larger
        int size = n + MAX_E;
        var fact = new long[size];
        fact[0] = 1;
        for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % MOD;
        var inv = new long[size];
        inv[size - 1] = PowMod(fact[size - 1], MOD - 2, MOD);
        for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;

        // ways[e]: spread e copies of one prime over n-1 gaps = C(n-1+e, e)
        var ways = new long[MAX_E];
        for (int e = 0; e < MAX_E; e++) ways[e] = fact[n - 1 + e] * inv[e] % MOD * inv[n - 1] % MOD;

        // smallest prime factor sieve
        var spf = new int[maxValue + 1];
        for (int i = 0; i <= maxValue; i++) spf[i] = i;
        for (int p = 2; p * p <= maxValue; p++)
        {
            if (spf[p] != p) continue;
            for (int m = p * p; m <= maxValue; m += p) if (spf[m] == m) spf[m] = p;
        }

        long total = 0;
        for (int v = 1; v <= maxValue; v++)
        {
            long res = 1;
            int x = v;
            while (x > 1)
            {
                int q = spf[x], e = 0;
                while (x % q == 0) { x /= q; e++; }
                res = res * ways[e] % MOD;
            }
            total = (total + res) % MOD;
        }
        return (int)total;
    }

    private static long PowMod(long b, long e, long mod)
    {
        long r = 1;
        b %= mod;
        while (e > 0)
        {
            if ((e & 1) == 1) r = r * b % mod;
            b = b * b % mod;
            e >>= 1;
        }
        return r;
    }
}
