public class Solution
{
    public int CountTexts(string pressedKeys)
    {
        const long MOD = 1_000_000_007;
        int n = pressedKeys.Length;
        // dp[i] = number of messages that produce the first i key presses
        var dp = new long[n + 1];
        dp[0] = 1;
        for (int i = 1; i <= n; i++)
        {
            char ch = pressedKeys[i - 1];
            int limit = ch == '7' || ch == '9' ? 4 : 3;
            long total = 0;
            // The last letter uses j presses of the same key (j = 1..limit).
            for (int j = 1; j <= limit; j++)
            {
                if (i - j < 0 || pressedKeys[i - j] != ch) break;
                total += dp[i - j];
            }
            dp[i] = total % MOD;
        }
        return (int)dp[n];
    }
}
