public class Solution
{
    public int SpecialPerm(int[] nums)
    {
        const int MOD = 1_000_000_007;
        int n = nums.Length, full = (1 << n) - 1;
        // dp[mask, last]: orderings of the elements in mask that end with nums[last]
        var dp = new int[1 << n, n];
        for (int i = 0; i < n; i++) dp[1 << i, i] = 1;
        for (int mask = 1; mask <= full; mask++)
        {
            for (int last = 0; last < n; last++)
            {
                int ways = dp[mask, last];
                if (ways == 0) continue;
                for (int nxt = 0; nxt < n; nxt++)
                {
                    if (((mask >> nxt) & 1) != 0) continue;
                    if (nums[nxt] % nums[last] == 0 || nums[last] % nums[nxt] == 0)
                    {
                        int m2 = mask | (1 << nxt);
                        dp[m2, nxt] = (dp[m2, nxt] + ways) % MOD;
                    }
                }
            }
        }
        long total = 0;
        for (int last = 0; last < n; last++) total += dp[full, last];
        return (int)(total % MOD);
    }
}
