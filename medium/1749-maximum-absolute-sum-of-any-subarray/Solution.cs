public class Solution
{
    public int MaxAbsoluteSum(int[] nums)
    {
        // every subarray sum is a difference of two prefix sums (the empty prefix 0 included)
        int hi = 0, lo = 0, cur = 0;
        foreach (int x in nums)
        {
            cur += x;
            hi = Math.Max(hi, cur);
            lo = Math.Min(lo, cur);
        }
        return hi - lo;
    }
}
