public class Solution
{
    public int MaxAscendingSum(int[] nums)
    {
        int best = nums[0], cur = nums[0];
        for (int i = 1; i < nums.Length; i++)
        {
            cur = nums[i] > nums[i - 1] ? cur + nums[i] : nums[i];
            if (cur > best) best = cur;
        }
        return best;
    }
}
