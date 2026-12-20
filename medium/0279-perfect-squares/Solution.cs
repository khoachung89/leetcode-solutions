public class Solution
{
    public int NumSquares(int n)
    {
        // dp[i] = fewest perfect squares that add up to i (complete knapsack)
        var dp = new int[n + 1];
        for (int i = 1; i <= n; i++)
        {
            dp[i] = i; // i ones always work
            for (int j = 1; j * j <= i; j++)
            {
                dp[i] = Math.Min(dp[i], dp[i - j * j] + 1);
            }
        }
        return dp[n];
    }
}
