public class Solution
{
    public int SmallestDivisor(int[] nums, int threshold)
    {
        int lo = 1, hi = nums.Max(); // d = max(nums) gives nums.Length <= threshold
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (Total(nums, mid) <= threshold) hi = mid; // mid works; a smaller one might too
            else lo = mid + 1; // mid is too small
        }
        return lo;
    }

    // Sum of ceil(x / d); long because d = 1 can add up to 5 * 10^10.
    private static long Total(int[] nums, int d)
    {
        long s = 0;
        foreach (int x in nums) s += (x + (long)d - 1) / d;
        return s;
    }
}
