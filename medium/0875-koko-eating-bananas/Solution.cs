public class Solution
{
    public int MinEatingSpeed(int[] piles, int h)
    {
        // The hours needed only shrink as speed grows, so binary search the first speed that fits.
        int lo = 1, hi = piles.Max();
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (Hours(piles, mid) <= h) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    // long: with speed 1 the total can reach 10^4 * 10^9.
    private static long Hours(int[] piles, int speed)
    {
        long total = 0;
        foreach (int p in piles) total += (p + (long)speed - 1) / speed; // ceil(p / speed)
        return total;
    }
}
