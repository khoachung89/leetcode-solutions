public class Solution
{
    public int LongestSubarray(int[] nums)
    {
        int best = 2, cur = 2; // any two neighbours form a valid subarray
        for (int i = 2; i < nums.Length; i++)
        {
            if ((long)nums[i] == (long)nums[i - 1] + nums[i - 2]) cur++; // the run keeps going
            else cur = 2; // restart with nums[i-1], nums[i]
            best = Math.Max(best, cur);
        }
        return best;
    }
}
