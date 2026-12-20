public class Solution
{
    public int RearrangeSticks(int n, int k)
    {
        const long MOD = 1_000_000_007;
        // dp[j] = ways to arrange the first i sticks (i grows) with j visible
        var dp = new long[k + 1];
        dp[0] = 1;
        for (int i = 1; i <= n; i++)
        {
            // right to left so dp[j - 1] still holds the value for i - 1 sticks
            for (int j = Math.Min(i, k); j >= 1; j--)
            {
                dp[j] = (dp[j - 1] + (long)(i - 1) * dp[j]) % MOD;
            }
            dp[0] = 0;
        }
        return (int)dp[k];
    }
}
