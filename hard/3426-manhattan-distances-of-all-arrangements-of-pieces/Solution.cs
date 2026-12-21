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

    public int DistanceSum(int m, int n, int k)
    {
        int cells = m * n;
        // Sum of Manhattan distances over all unordered pairs of cells.
        long pairSum = 0;
        for (long d = 1; d < m; d++) pairSum = (pairSum + d * (m - d) % MOD * n % MOD * n) % MOD;
        for (long d = 1; d < n; d++) pairSum = (pairSum + d * (n - d) % MOD * m % MOD * m) % MOD;

        // Each pair appears in C(cells - 2, k - 2) arrangements.
        int top = cells - 2, bottom = k - 2;
        var fact = new long[top + 1];
        fact[0] = 1;
        for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
        long ways = fact[top] * PowMod(fact[bottom] * fact[top - bottom] % MOD, MOD - 2) % MOD;
        return (int)(pairSum * ways % MOD);
    }
}
