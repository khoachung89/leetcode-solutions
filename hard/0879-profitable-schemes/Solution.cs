public class Solution
{
    public int ProfitableSchemes(int n, int minProfit, int[] group, int[] profit)
    {
        const int MOD = 1_000_000_007;
        // dp[m, p]: number of crime subsets using exactly m members whose profit, capped at
        // minProfit, is p. Capping merges every "already profitable enough" state into one column.
        var dp = new int[n + 1, minProfit + 1];
        dp[0, 0] = 1;
        for (int c = 0; c < group.Length; c++)
        {
            int g = group[c], gain = profit[c];
            // 0/1 knapsack: walk members downwards so each crime is used at most once.
            for (int m = n; m >= g; m--)
            {
                for (int p = minProfit; p >= 0; p--)
                {
                    if (dp[m - g, p] == 0) continue;
                    int q = Math.Min(minProfit, p + gain);
                    dp[m, q] = (int)(((long)dp[m, q] + dp[m - g, p]) % MOD); // long: the sum can pass int range
                }
            }
        }
        long total = 0;
        for (int m = 0; m <= n; m++) total += dp[m, minProfit];
        return (int)(total % MOD);
    }
}
