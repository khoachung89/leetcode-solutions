public class Solution
{
    public int NumWays(int steps, int arrLen)
    {
        const long MOD = 1_000_000_007;
        // A pointer that walks right more than steps / 2 cannot come back to 0 in time.
        int width = Math.Min(arrLen, steps / 2 + 1);
        var dp = new long[width]; // dp[i] = ways to be at index i
        dp[0] = 1;
        for (int s = 0; s < steps; s++)
        {
            var nxt = new long[width];
            for (int i = 0; i < width; i++)
            {
                long ways = dp[i];
                if (i > 0) ways += dp[i - 1];
                if (i + 1 < width) ways += dp[i + 1];
                nxt[i] = ways % MOD;
            }
            dp = nxt;
        }
        return (int)dp[0];
    }
}
