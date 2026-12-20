public class Solution
{
    public int MaximumScore(int[] nums, int[] multipliers)
    {
        int n = nums.Length, m = multipliers.Length;
        var dp = new int[m + 1];
        for (int i = m - 1; i >= 0; i--)
        {
            int mult = multipliers[i];
            var nxt = new int[i + 1];
            for (int left = 0; left <= i; left++)
            {
                int right = n - 1 - (i - left);
                nxt[left] = Math.Max(mult * nums[left] + dp[left + 1], mult * nums[right] + dp[left]);
            }
            dp = nxt;
        }
        return dp[0];
    }
}
