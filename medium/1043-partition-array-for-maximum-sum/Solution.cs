public class Solution
{
    public int MaxSumAfterPartitioning(int[] arr, int k)
    {
        int n = arr.Length;
        // dp[i]: best total for the prefix arr[0..i).
        var dp = new int[n + 1];
        for (int i = 1; i <= n; i++)
        {
            int peak = 0;
            // The last block is arr[i-len .. i).
            for (int len = 1; len <= Math.Min(k, i); len++)
            {
                peak = Math.Max(peak, arr[i - len]);
                dp[i] = Math.Max(dp[i], dp[i - len] + peak * len);
            }
        }
        return dp[n];
    }
}
