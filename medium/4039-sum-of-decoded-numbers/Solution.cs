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

    public int SumDecoded(long[] nums)
    {
        long total = 0;
        foreach (long v in nums)
        {
            int width = (int)(v % 10);
            string digits = (v / 10).ToString();
            long x = long.Parse(digits.Substring(0, width));
            long y = long.Parse(digits.Substring(width));
            total = (total + PowMod(x, y)) % Mod;
        }
        return (int)total;
    }
}
