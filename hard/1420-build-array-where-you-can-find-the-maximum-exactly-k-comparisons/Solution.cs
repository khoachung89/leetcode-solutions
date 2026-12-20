public class Solution
{
    public int NumOfArrays(int n, int m, int k)
    {
        const long MOD = 1_000_000_007;
        if (k == 0 || k > m) return 0;
        // dp[j, c]: arrays of the current length whose maximum is j and cost is c
        var dp = new long[m + 1, k + 1];
        for (int j = 1; j <= m; j++) dp[j, 1] = 1;
        for (int len = 2; len <= n; len++)
        {
            var next = new long[m + 1, k + 1];
            for (int c = 1; c <= k; c++)
            {
                long prefix = 0; // sum of dp[j', c - 1] for j' < j
                for (int j = 1; j <= m; j++)
                {
                    // next value <= j keeps max and cost; a new max j raises cost by one
                    next[j, c] = (dp[j, c] * j + prefix) % MOD;
                    prefix = (prefix + dp[j, c - 1]) % MOD;
                }
            }
            dp = next;
        }
        long total = 0;
        for (int j = 1; j <= m; j++) total = (total + dp[j, k]) % MOD;
        return (int)total;
    }
}
