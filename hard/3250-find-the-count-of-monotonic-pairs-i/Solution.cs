public class Solution
{
    public int CountOfPairs(int[] nums)
    {
        const int MOD = 1_000_000_007;
        int top = nums.Max();
        // dp[j]: number of valid prefixes whose last arr1 value is j.
        var dp = new long[top + 1];
        for (int j = 0; j <= nums[0]; j++) dp[j] = 1;
        for (int i = 1; i < nums.Length; i++)
        {
            var prefix = new long[top + 1];
            long running = 0;
            for (int j = 0; j <= top; j++)
            {
                running = (running + dp[j]) % MOD;
                prefix[j] = running;
            }
            int d = Math.Max(0, nums[i] - nums[i - 1]); // arr1 must rise by at least d
            var next = new long[top + 1];
            for (int j = d; j <= nums[i]; j++) next[j] = prefix[j - d];
            dp = next;
        }
        long total = 0;
        foreach (long v in dp) total = (total + v) % MOD;
        return (int)total;
    }
}
