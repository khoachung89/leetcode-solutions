public class Solution
{
    public int MaxIncreasingSubarrays(IList<int> nums)
    {
        int prev = 0, cur = 0, best = 0; // lengths of the previous and the current strictly increasing run
        for (int i = 0; i < nums.Count; i++)
        {
            if (i > 0 && nums[i] > nums[i - 1]) cur++;
            else
            {
                prev = cur;
                cur = 1;
            }
            best = Math.Max(best, Math.Max(cur / 2, Math.Min(prev, cur)));
        }
        return best;
    }
}
