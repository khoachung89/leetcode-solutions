public class Solution
{
    public int MinimizeArrayValue(int[] nums)
    {
        // Values can only move left, so the first i+1 cells can at best share
        // their total evenly: the answer is the largest ceil(prefix / length).
        long best = 0, prefix = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            prefix += nums[i];
            best = Math.Max(best, (prefix + i) / (i + 1));
        }
        return (int)best;
    }
}
