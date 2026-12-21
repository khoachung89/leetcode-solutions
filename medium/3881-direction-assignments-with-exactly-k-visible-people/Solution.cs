public class Solution
{
    private const long MOD = 1_000_000_007;

    public int CountVisiblePeople(int n, int pos, int k)
    {
        // Each other person has exactly one visible direction, so the visible set is any
        // k of the n - 1 others: C(n - 1, k); the person at pos picks freely: times 2.
        long m = n - 1;
        long num = 1, den = 1;
        for (long i = 1; i <= k; i++)
        {
            num = num * (m - k + i) % MOD;
            den = den * i % MOD;
        }
        return (int)(2 * num % MOD * Power(den, MOD - 2) % MOD);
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
