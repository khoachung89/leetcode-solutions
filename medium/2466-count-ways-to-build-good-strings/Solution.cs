public class Solution
{
    public int CountGoodStrings(int low, int high, int zero, int one)
    {
        const int MOD = 1_000_000_007;
        // dp[L]: number of strings of length exactly L. The last block is either
        // `zero` zeros or `one` ones, so dp[L] = dp[L - zero] + dp[L - one].
        var dp = new long[high + 1];
        dp[0] = 1;
        long total = 0;
        for (int len = 1; len <= high; len++)
        {
            long ways = 0;
            if (len >= zero) ways += dp[len - zero];
            if (len >= one) ways += dp[len - one];
            dp[len] = ways % MOD;
            if (len >= low) total = (total + dp[len]) % MOD;
        }
        return (int)total;
    }
}
