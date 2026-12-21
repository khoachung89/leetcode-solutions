public class Solution
{
    private const long Mod = 1_000_000_007;

    private static long PowMod(long b, long e)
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

    public int SumOfNumbers(int l, int r, int k)
    {
        long m = r - l + 1;
        long digitSum = (long)(l + r) * m / 2;
        long repunit = (PowMod(10, k) - 1 + Mod) % Mod * PowMod(9, Mod - 2) % Mod;
        return (int)(digitSum * PowMod(m, k - 1) % Mod * repunit % Mod);
    }
}
