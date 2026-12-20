public class Solution
{
    public int MySqrt(int x)
    {
        // Largest r with r * r <= x lies in [0, x]. Use long: mid * mid overflows int.
        long lo = 0, hi = x;
        while (lo < hi)
        {
            long mid = (lo + hi + 1) / 2; // round up so lo = mid always makes progress
            if (mid * mid <= x) lo = mid;
            else hi = mid - 1;
        }
        return (int)lo;
    }
}
