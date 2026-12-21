public class Solution
{
    public long MaxTotalValue(int[] nums, int k)
    {
        int hi = nums[0], lo = nums[0];
        foreach (int x in nums)
        {
            if (x > hi) hi = x;
            if (x < lo) lo = x;
        }
        // The whole array has the largest possible max - min, and it may be chosen k times.
        return (long)k * (hi - lo);
    }
}
