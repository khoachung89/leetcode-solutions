public class Solution
{
    public int BitwiseComplement(int n)
    {
        // Build a mask of ones as wide as n's binary form (0 counts as one digit).
        int mask = 1;
        while (mask < n) mask = (mask << 1) | 1; // stops at 2^31 - 1 at most
        return n ^ mask;
    }
}
