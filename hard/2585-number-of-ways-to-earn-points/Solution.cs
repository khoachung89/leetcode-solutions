public class Solution
{
    public int WaysToReachTarget(int target, int[][] types)
    {
        const int MOD = 1_000_000_007;
        // dp[s] = ways to score exactly s using the types processed so far.
        var dp = new long[target + 1];
        dp[0] = 1;
        foreach (var t in types)
        {
            int count = t[0], marks = t[1];
            // Go from high to low so dp[s - c * marks] still holds the previous types' value.
            for (int s = target; s > 0; s--)
            {
                long total = dp[s];
                for (int c = 1; c <= count && c * marks <= s; c++) total += dp[s - c * marks];
                dp[s] = total % MOD;
            }
        }
        return (int)dp[target];
    }
}
