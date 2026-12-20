public class Solution
{
    public int MaximumJumps(int[] nums, int target)
    {
        int n = nums.Length;
        var dp = new int[n]; // dp[j] = most jumps that land on j, -1 if unreachable
        Array.Fill(dp, -1);
        dp[0] = 0;
        for (int j = 1; j < n; j++)
        {
            for (int i = 0; i < j; i++)
            {
                // the difference can reach 2e9, so compare in 64 bits
                if (dp[i] != -1 && Math.Abs((long)nums[j] - nums[i]) <= target)
                    dp[j] = Math.Max(dp[j], dp[i] + 1);
            }
        }
        return dp[n - 1];
    }
}
