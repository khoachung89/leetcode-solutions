public class Solution
{
    public int IntegerBreak(int n)
    {
        // 2 and 3 must still be split into at least two parts.
        if (n <= 3) return n - 1;
        // Use as many 3s as possible, but never leave a lone 1:
        // stop while the rest is 2, 3 or 4 (4 = 2 + 2 beats 3 + 1).
        int product = 1;
        while (n > 4)
        {
            product *= 3;
            n -= 3;
        }
        return product * n;
    }
}
