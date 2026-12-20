public class Solution
{
    public int LongestSubarray(int[] nums)
    {
        // AND never grows, so the best AND is max(nums); find the longest run of that value.
        int top = nums.Max();
        int best = 0, run = 0;
        foreach (int x in nums)
        {
            run = x == top ? run + 1 : 0;
            best = Math.Max(best, run);
        }
        return best;
    }
}
