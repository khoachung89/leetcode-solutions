public class Solution
{
    private const int Mod = 1337;

    public int SuperPow(int a, int[] b)
    {
        a %= Mod;
        int result = 1;
        // a^(10*rest + d) = (a^rest)^10 * a^d, read the exponent's digits left to right.
        foreach (int d in b) result = PowMod(result, 10) * PowMod(a, d) % Mod;
        return result;
    }

    // base^exp mod 1337 for a small exponent (a single digit or 10); products stay below 1337^2.
    private static int PowMod(int baseValue, int exp)
    {
        int result = 1;
        for (int i = 0; i < exp; i++) result = result * baseValue % Mod;
        return result;
    }
}
