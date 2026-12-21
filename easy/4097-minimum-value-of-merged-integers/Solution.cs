public class Solution
{
    public int MinMergedInteger(int[] nums)
    {
        int best = int.MaxValue;
        for (int i = 0; i < nums.Length; i += 2)
        {
            best = Math.Min(best, int.Parse(nums[i].ToString() + nums[i + 1].ToString()));
        }
        return best;
    }
}
