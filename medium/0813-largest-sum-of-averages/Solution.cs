public class Solution
{
    public double LargestSumOfAverages(int[] nums, int k)
    {
        int n = nums.Length;
        var prefix = new long[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
        double Avg(int i, int j) => (double)(prefix[j] - prefix[i]) / (j - i); // average of nums[i..j-1]

        // dp[i]: best score for the suffix starting at i split into at most `groups` parts
        var dp = new double[n];
        for (int i = 0; i < n; i++) dp[i] = Avg(i, n); // one group
        for (int g = 1; g < k; g++)
            for (int i = 0; i < n; i++)
                // left to right: dp[j] for j > i still holds one group fewer
                for (int j = i + 1; j < n; j++)
                    dp[i] = Math.Max(dp[i], Avg(i, j) + dp[j]);
        return dp[0];
    }
}
