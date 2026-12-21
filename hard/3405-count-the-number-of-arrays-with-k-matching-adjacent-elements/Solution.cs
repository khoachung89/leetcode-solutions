public class Solution
{
    private const long Mod = 1_000_000_007;

    private static long Power(long b, long e)
    {
        long r = 1;
        b %= Mod;
        while (e > 0)
        {
            if ((e & 1) == 1) r = r * b % Mod;
            b = b * b % Mod;
            e >>= 1;
        }
        return r;
    }

    public int CountGoodArrays(int n, int m, int k)
    {
        // choose which k of the n - 1 adjacent pairs are equal, m choices for the first value,
        // and m - 1 choices for every value that starts a new block
        var fact = new long[n];
        fact[0] = 1;
        for (int i = 1; i < n; i++) fact[i] = fact[i - 1] * i % Mod;
        long choose = fact[n - 1] * Power(fact[k] * fact[n - 1 - k] % Mod, Mod - 2) % Mod;
        return (int)(choose * m % Mod * Power(m - 1, n - 1 - k) % Mod);
    }
}
