public class Solution
{
    public bool ConsecutiveSetBits(int n)
    {
        // bit i of n & (n >> 1) is set exactly when bits i and i + 1 of n are both set
        int pairs = n & (n >> 1);
        return pairs != 0 && (pairs & (pairs - 1)) == 0; // exactly one such bit
    }
}
