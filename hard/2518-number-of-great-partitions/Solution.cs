public class Solution
{
    public int CountPartitions(int[] nums, int k)
    {
        const long MOD = 1_000_000_007;
        long sum = 0;
        foreach (int x in nums) sum += x;
        if (sum < 2L * k) return 0;
        // dp[s] = number of subsets whose sum is exactly s (only s < k matters).
        var dp = new long[k];
        dp[0] = 1;
        long total = 1;
        foreach (int x in nums)
        {
            total = total * 2 % MOD;
            for (int s = k - 1; s >= x; s--) dp[s] = (dp[s] + dp[s - x]) % MOD;
        }
        long small = 0;
        foreach (long v in dp) small = (small + v) % MOD;
        // A subset with sum < k ruins the partition whether it is the first or the second group.
        return (int)(((total - 2 * small) % MOD + MOD) % MOD);
    }
}
