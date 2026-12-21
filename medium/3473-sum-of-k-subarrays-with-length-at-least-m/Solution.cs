public class Solution
{
    public int MaxSum(int[] nums, int k, int m)
    {
        int n = nums.Length;
        const long NEG = long.MinValue / 4;
        var pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
        // dp[i]: best sum of t subarrays inside the first i elements
        var dp = new long[n + 1]; // t = 0
        for (int t = 0; t < k; t++)
        {
            var ndp = new long[n + 1];
            ndp[0] = NEG;
            long best = NEG; // max over j <= i - m of dp[j] - pre[j]
            for (int i = 1; i <= n; i++)
            {
                if (i >= m && dp[i - m] > NEG) best = Math.Max(best, dp[i - m] - pre[i - m]);
                long take = best > NEG ? best + pre[i] : NEG;
                ndp[i] = Math.Max(ndp[i - 1], take);
            }
            dp = ndp;
        }
        return (int)dp[n];
    }
}
