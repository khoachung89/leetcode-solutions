public class Solution
{
    public int MaxProduct(int[] nums)
    {
        // long keeps the running products safe; any real subarray product fits in int.
        long best = nums[0], curMax = nums[0], curMin = nums[0];
        for (int i = 1; i < nums.Length; i++)
        {
            long x = nums[i];
            if (x < 0) (curMax, curMin) = (curMin, curMax); // a negative swaps the roles
            curMax = Math.Max(x, curMax * x);
            curMin = Math.Min(x, curMin * x);
            best = Math.Max(best, curMax);
        }
        return (int)best;
    }
}
