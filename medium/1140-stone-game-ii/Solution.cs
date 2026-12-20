public class Solution
{
    public int StoneGameII(int[] piles)
    {
        int n = piles.Length;
        var suffix = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) suffix[i] = suffix[i + 1] + piles[i];
        var dp = new int[n + 1, n + 1];
        for (int i = n - 1; i >= 0; i--)
        {
            for (int m = 1; m <= n; m++)
            {
                if (i + 2 * m >= n)
                {
                    dp[i, m] = suffix[i];
                    continue;
                }
                int best = 0;
                for (int x = 1; x <= 2 * m; x++)
                {
                    best = Math.Max(best, suffix[i] - dp[i + x, Math.Max(m, x)]);
                }
                dp[i, m] = best;
            }
        }
        return dp[0, 1];
    }
}
