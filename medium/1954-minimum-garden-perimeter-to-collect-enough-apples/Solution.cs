public class Solution
{
    public long MinimumPerimeter(long neededApples)
    {
        // a square with corners (+-k, +-k) holds 2k(k+1)(2k+1) apples
        long lo = 1, hi = 100000;
        while (lo < hi)
        {
            long mid = (lo + hi) / 2;
            if (2 * mid * (mid + 1) * (2 * mid + 1) >= neededApples) hi = mid;
            else lo = mid + 1;
        }
        return 8 * lo;
    }
}
