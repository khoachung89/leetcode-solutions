public class Solution
{
    public int Change(int amount, int[] coins)
    {
        // dp[a] = number of combinations that make amount a with the coins seen so far.
        var dp = new int[amount + 1];
        dp[0] = 1;
        foreach (int c in coins) // coins in the outer loop: each combination is counted once
        {
            for (int a = c; a <= amount; a++)
            {
                // Intermediate amounts may overflow; the final answer fits and wrapping keeps it exact.
                dp[a] = unchecked(dp[a] + dp[a - c]);
            }
        }
        return dp[amount];
    }
}
