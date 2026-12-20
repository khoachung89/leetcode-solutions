public class Solution
{
    public int MaximumDifference(int[] nums)
    {
        int best = -1;
        int lowest = nums[0]; // smallest value seen to the left
        for (int i = 1; i < nums.Length; i++)
        {
            int x = nums[i];
            if (x > lowest) best = Math.Max(best, x - lowest);
            else lowest = x;
        }
        return best;
    }
}
