public class Solution
{
    public long MaxArrayValue(int[] nums)
    {
        // Sweep from the right, absorbing every value that fits into the running block.
        long cur = nums[nums.Length - 1];
        long best = cur;
        for (int i = nums.Length - 2; i >= 0; i--)
        {
            cur = nums[i] <= cur ? cur + nums[i] : nums[i];
            if (cur > best) best = cur;
        }
        return best;
    }
}
