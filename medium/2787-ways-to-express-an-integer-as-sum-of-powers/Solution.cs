public class Solution
{
    public int NumberOfWays(int n, int x)
    {
        const int MOD = 1_000_000_007;
        // dp[s] = number of sets of distinct bases used so far whose powers sum to s
        var dp = new int[n + 1];
        dp[0] = 1;
        for (int b = 1; ; b++)
        {
            long pl = 1;
            for (int k = 0; k < x; k++) pl *= b;
            if (pl > n) break;
            int p = (int)pl;
            for (int s = n; s >= p; s--)
            {
                // descending: each base at most once
                dp[s] = (dp[s] + dp[s - p]) % MOD;
            }
        }
        return dp[n];
    }
}
