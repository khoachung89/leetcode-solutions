public class Solution
{
    public int CountGoodArrays(int[] nums)
    {
        const long MOD = 1_000_000_007;
        const int MAXV = 100;
        // dp[v] = number of good prefixes ending with value v; dp[0] and dp[MAXV + 1] stay 0
        var dp = new long[MAXV + 2];
        var next = new long[MAXV + 2];
        for (int v = 1; v <= nums[0]; v++) dp[v] = 1;
        for (int i = 1; i < nums.Length; i++)
        {
            Array.Clear(next);
            for (int v = 1; v <= nums[i]; v++) next[v] = (dp[v - 1] + dp[v] + dp[v + 1]) % MOD;
            (dp, next) = (next, dp);
        }
        long total = 0;
        foreach (long x in dp) total = (total + x) % MOD;
        return (int)total;
    }
}
