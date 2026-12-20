public class Solution
{
    public int MinNonZeroProduct(int p)
    {
        const long MOD = 1_000_000_007;
        long top = (1L << p) - 1; // the largest number, kept as is (fits: p <= 60)
        // the other numbers pair up into (top - 1) * 1, and there are 2^(p-1) - 1 such pairs
        long exp = (1L << (p - 1)) - 1;
        long b = (top - 1) % MOD;
        long result = top % MOD;
        while (exp > 0)
        {
            if ((exp & 1) == 1) result = result * b % MOD;
            b = b * b % MOD;
            exp >>= 1;
        }
        return (int)result;
    }
}
