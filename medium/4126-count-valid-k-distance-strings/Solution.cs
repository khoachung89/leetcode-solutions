public class Solution
{
    private const long Mod = 1_000_000_007L;

    private static long Power(long b, long e)
    {
        long result = 1;
        b %= Mod;
        for (; e > 0; e >>= 1)
        {
            if ((e & 1) == 1) result = result * b % Mod;
            b = b * b % Mod;
        }
        return result;
    }

    public int CountValidStrings(int n, int k)
    {
        // The first k characters are free; every later one only has to differ from the one k places back.
        return (int)(Power(26, k) * Power(25, n - k) % Mod);
    }
}
