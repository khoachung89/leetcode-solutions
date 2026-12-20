public class Solution
{
    private const long Mod = 1_000_000_007;

    private static long Power(long b, long exp)
    {
        long result = 1;
        b %= Mod;
        while (exp > 0)
        {
            if ((exp & 1) == 1) result = result * b % Mod;
            b = b * b % Mod;
            exp >>= 1;
        }
        return result;
    }

    public int CountGoodNumbers(long n)
    {
        long evenPositions = (n + 1) / 2; // 5 choices each
        long oddPositions = n / 2; // 4 choices each
        return (int)(Power(5, evenPositions) * Power(4, oddPositions) % Mod);
    }
}
