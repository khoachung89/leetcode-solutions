public class Solution
{
    public int LongestMonotonicSubarray(int[] nums)
    {
        int best = 1, inc = 1, dec = 1; // run lengths ending at the current element
        for (int i = 1; i < nums.Length; i++)
        {
            inc = nums[i] > nums[i - 1] ? inc + 1 : 1;
            dec = nums[i] < nums[i - 1] ? dec + 1 : 1;
            best = Math.Max(best, Math.Max(inc, dec));
        }
        return best;
    }
}
