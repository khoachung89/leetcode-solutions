public class Solution
{
    public int ConcatenatedBinary(int n)
    {
        const long MOD = 1_000_000_007;
        long res = 0;
        int bits = 0; // bit length of the current number i
        for (int i = 1; i <= n; i++)
        {
            if ((i & (i - 1)) == 0) bits++; // i is a power of two: one more bit
            res = ((res << bits) | (long)i) % MOD;
        }
        return (int)res;
    }
}
