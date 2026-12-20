public class Solution
{
    public int SmallestRangeI(int[] nums, int k)
    {
        // raise the minimum by k and lower the maximum by k; the gap cannot go below 0
        return Math.Max(0, nums.Max() - nums.Min() - 2 * k);
    }
}
