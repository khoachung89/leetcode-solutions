public class Solution
{
    private const long MOD = 1_000_000_007L;

    public int CountGoodStrings(long n)
    {
        // Good strings = a/b strings whose maximal runs all have odd length.
        // Compositions of n into odd parts: Fibonacci F(n); times 2 for the first letter.
        return (int)(2 * Fib(n).f % MOD);
    }

    // (F(m), F(m + 1)) modulo MOD by fast doubling
    private static (long f, long g) Fib(long m)
    {
        if (m == 0) return (0, 1);
        var (f, g) = Fib(m >> 1);
        long c = f * (((2 * g - f) % MOD + MOD) % MOD) % MOD;
        long d = (f * f + g * g) % MOD;
        return (m & 1) == 1 ? (d, (c + d) % MOD) : (c, d);
    }
}
