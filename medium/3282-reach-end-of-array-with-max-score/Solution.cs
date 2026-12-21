public class Solution
{
    public long FindMaximumScore(IList<int> nums)
    {
        // each step from i pays nums[i]; the best value to pay with is the largest seen so far
        long total = 0;
        int best = 0;
        for (int i = 0; i < nums.Count - 1; i++)
        {
            best = Math.Max(best, nums[i]);
            total += best;
        }
        return total;
    }
}
