public class Solution
{
    public int CoinChange(int[] coins, int amount)
    {
        int inf = amount + 1;
        var dp = new int[amount + 1]; // dp[a] = fewest coins that sum to a
        Array.Fill(dp, inf);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++)
            foreach (int c in coins)
                if (c <= a && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1;
        return dp[amount] == inf ? -1 : dp[amount];
    }
}
