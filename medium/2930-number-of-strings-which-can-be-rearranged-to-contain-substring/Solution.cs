public class Solution
{
    private const long Mod = 1_000_000_007;

    public int StringCount(int n)
    {
        // Count the strings that miss the multiset {l, e, e, t} and subtract.
        // Bad events: A = no 'l', B = fewer than two 'e', C = no 't'.
        long total = Power(26, n);
        long single = (3 * Power(25, n) + n * Power(25, n - 1)) % Mod; // |A| + |B| + |C|
        long dbl = (3 * Power(24, n) + 2L * n % Mod * Power(24, n - 1)) % Mod; // pairwise intersections
        long triple = (Power(23, n) + n * Power(23, n - 1)) % Mod; // |A∩B∩C|
        long ans = ((total - single + dbl - triple) % Mod + 2 * Mod) % Mod;
        return (int)ans;
    }

    private static long Power(long b, int e)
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
}
