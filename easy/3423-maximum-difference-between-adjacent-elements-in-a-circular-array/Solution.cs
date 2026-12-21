public class Solution
{
    public int MaxAdjacentDistance(int[] nums)
    {
        int n = nums.Length, best = 0;
        for (int i = 0; i < n; i++)
        {
            best = Math.Max(best, Math.Abs(nums[i] - nums[(i + 1) % n]));
        }
        return best;
    }
}
