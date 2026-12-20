public class Solution
{
    private const long Mod = 1_000_000_007;

    private static long Power(long b, long e)
    {
        long result = 1;
        b %= Mod;
        while (e > 0)
        {
            if ((e & 1) == 1) result = result * b % Mod;
            b = b * b % Mod;
            e >>= 1;
        }
        return result;
    }

    public int MaxNiceDivisors(int primeFactors)
    {
        if (primeFactors <= 3) return primeFactors;
        int q = primeFactors / 3, r = primeFactors % 3;
        if (r == 0) return (int)Power(3, q);
        if (r == 1) return (int)(Power(3, q - 1) * 4 % Mod);
        return (int)(Power(3, q) * 2 % Mod);
    }
}
