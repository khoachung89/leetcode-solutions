public class Solution
{
    public int NumberOfArrays(string s, int k)
    {
        const int MOD = 1_000_000_007;
        int n = s.Length;
        var dp = new long[n + 1]; // dp[i] = ways to split the suffix s[i:]
        dp[n] = 1;
        for (int i = n - 1; i >= 0; i--)
        {
            if (s[i] == '0') continue; // no number may start with a leading zero
            long num = 0, total = 0;
            for (int j = i; j < n; j++)
            {
                num = num * 10 + (s[j] - '0');
                if (num > k) break; // longer pieces only grow
                total = (total + dp[j + 1]) % MOD;
            }
            dp[i] = total;
        }
        return (int)dp[0];
    }
}
