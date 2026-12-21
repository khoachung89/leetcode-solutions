public class Solution
{
    public int LongestGoodSubsequence(int[] nums)
    {
        int n = nums.Length;
        int limit = nums.Max() - nums.Min();
        // sieve of Eratosthenes up to the largest possible difference
        var composite = new bool[limit + 1];
        composite[0] = true;
        if (limit >= 1) composite[1] = true;
        for (long p = 2; p * p <= limit; p++)
            if (!composite[p])
                for (long q = p * p; q <= limit; q += p) composite[q] = true;
        var dp = new int[n]; // dp[j] = longest good subsequence ending at j
        int best = 1;
        for (int j = 0; j < n; j++)
        {
            dp[j] = 1;
            for (int i = 0; i < j; i++)
                if (!composite[Math.Abs(nums[j] - nums[i])] && dp[i] + 1 > dp[j]) dp[j] = dp[i] + 1;
            best = Math.Max(best, dp[j]);
        }
        return best;
    }
}
