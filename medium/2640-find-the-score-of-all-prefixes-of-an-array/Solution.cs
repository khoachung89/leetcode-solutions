public class Solution
{
    public long[] FindPrefixScore(int[] nums)
    {
        var ans = new long[nums.Length];
        long best = 0, total = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            best = Math.Max(best, nums[i]); // max of the prefix so far
            total += nums[i] + best; // conversion value of nums[i], added to the running score
            ans[i] = total;
        }
        return ans;
    }
}
