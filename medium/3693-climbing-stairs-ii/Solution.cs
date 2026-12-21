public class Solution
{
    public int ClimbStairs(int n, int[] costs)
    {
        // dp[j]: cheapest way to stand on step j (step 0 is free)
        var dp = new long[n + 1];
        for (int j = 1; j <= n; j++)
        {
            long best = long.MaxValue;
            for (int jump = 1; jump <= 3 && j - jump >= 0; jump++)
            {
                best = Math.Min(best, dp[j - jump] + jump * jump);
            }
            dp[j] = best + costs[j - 1];
        }
        return (int)dp[n];
    }
}
