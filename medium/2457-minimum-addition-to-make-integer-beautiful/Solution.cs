public class Solution
{
    public long MakeIntegerBeautiful(long n, int target)
    {
        static long DigitSum(long v)
        {
            long s = 0;
            while (v > 0)
            {
                s += v % 10;
                v /= 10;
            }
            return s;
        }

        long x = n, p = 10;
        while (DigitSum(x) > target)
        {
            x = (x / p + 1) * p; // zero out the lowest digits and carry one up
            p *= 10;
        }
        return x - n;
    }
}
