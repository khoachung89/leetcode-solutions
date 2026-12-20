public class Solution
{
    public long[] SumOfThree(long num)
    {
        // (x - 1) + x + (x + 1) = 3x, so num must be a multiple of 3.
        if (num % 3 != 0) return Array.Empty<long>();
        long x = num / 3;
        return new[] { x - 1, x, x + 1 };
    }
}
