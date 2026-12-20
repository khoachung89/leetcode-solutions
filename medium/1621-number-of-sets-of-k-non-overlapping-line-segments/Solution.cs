public class Solution
{
    private const long MOD = 1_000_000_007;

    public int NumberOfSets(int n, int k)
    {
        // Answer = C(n + k - 1, 2k): pick 2k positions out of n + k - 1 "stretched" points.
        long m = n + k - 1;
        int r = 2 * k;
        long num = 1, den = 1;
        for (int i = 0; i < r; i++)
        {
            num = num * (m - i) % MOD;
            den = den * (i + 1) % MOD;
        }
        return (int)(num * ModPow(den, MOD - 2) % MOD);
    }

    private static long ModPow(long b, long e)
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
