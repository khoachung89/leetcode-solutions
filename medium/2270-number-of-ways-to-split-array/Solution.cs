public class Solution
{
    public int WaysToSplitArray(int[] nums)
    {
        long total = 0;
        foreach (int x in nums) total += x;
        long left = 0;
        int ways = 0;
        // The left part must keep at least one element on the right.
        for (int i = 0; i < nums.Length - 1; i++)
        {
            left += nums[i];
            if (left >= total - left) ways++;
        }
        return ways;
    }
}
