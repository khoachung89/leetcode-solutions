public class Solution
{
    public bool IsPowerOfTwo(int n)
    {
        // A power of two has exactly one set bit; n & (n - 1) clears the lowest set bit.
        return n > 0 && (n & (n - 1)) == 0;
    }
}
