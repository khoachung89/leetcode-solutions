public class Solution
{
    public int NumPermsDISequence(string s)
    {
        const long MOD = 1_000_000_007;
        int n = s.Length;
        // dp[j]: ways for the first i+1 values with the last one j-th smallest among them
        long[] dp = { 1 };
        for (int i = 1; i <= n; i++)
        {
            var prefix = new long[i + 1]; // prefix[j] = dp[0] + ... + dp[j-1]
            for (int j = 0; j < i; j++) prefix[j + 1] = (prefix[j] + dp[j]) % MOD;
            var next = new long[i + 1];
            for (int j = 0; j <= i; j++)
            {
                if (s[i - 1] == 'I') next[j] = prefix[j]; // previous rank was below j
                else next[j] = (prefix[i] - prefix[j] + MOD) % MOD; // previous rank was j or above
            }
            dp = next;
        }
        long total = 0;
        foreach (long v in dp) total = (total + v) % MOD;
        return (int)total;
    }
}
