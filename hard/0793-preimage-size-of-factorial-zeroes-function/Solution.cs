public class Solution
{
    public int PreimageSizeFZF(int k)
    {
        // x values with exactly k zeroes form the range [first(k), first(k + 1)).
        return (int)(FirstWithAtLeast(k + 1L) - FirstWithAtLeast(k));
    }

    private static long Zeros(long x) // trailing zeroes of x!
    {
        long total = 0;
        while (x > 0)
        {
            x /= 5;
            total += x;
        }
        return total;
    }

    private static long FirstWithAtLeast(long t) // smallest x with Zeros(x) >= t
    {
        long lo = 0, hi = 5 * t; // Zeros(5t) >= t
        while (lo < hi)
        {
            long mid = lo + (hi - lo) / 2;
            if (Zeros(mid) >= t) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
