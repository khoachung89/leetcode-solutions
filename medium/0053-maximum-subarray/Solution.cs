public class Solution
{
    public int MaxSubArray(int[] nums)
    {
        int best = nums[0], current = nums[0];
        for (int i = 1; i < nums.Length; i++)
        {
            // Either extend the run ending at the previous element, or start fresh at nums[i].
            current = Math.Max(nums[i], current + nums[i]);
            best = Math.Max(best, current);
        }
        return best;
    }
}
