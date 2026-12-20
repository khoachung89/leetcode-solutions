public class Solution
{
    public int MaxSubarraySumCircular(int[] nums)
    {
        int total = 0, curMax = 0, curMin = 0;
        int bestMax = nums[0], bestMin = nums[0];
        foreach (int x in nums)
        {
            total += x;
            curMax = Math.Max(curMax + x, x);
            bestMax = Math.Max(bestMax, curMax);
            curMin = Math.Min(curMin + x, x);
            bestMin = Math.Min(bestMin, curMin);
        }
        if (bestMax < 0) return bestMax; // all negative: wrapping would leave nothing
        return Math.Max(bestMax, total - bestMin);
    }
}
