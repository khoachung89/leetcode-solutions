public class Solution
{
    public int FindLengthOfLCIS(int[] nums)
    {
        int best = 0, run = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            // Extend the current run if it keeps rising, otherwise start a new run here.
            run = i > 0 && nums[i - 1] < nums[i] ? run + 1 : 1;
            best = Math.Max(best, run);
        }
        return best;
    }
}
