public class Solution
{
    public int LongestPalindromeSubseq(string s)
    {
        int n = s.Length;
        // dp[j] = LPS length of s[i..j] for the current i (row i of the 2D table).
        var dp = new int[n];
        for (int i = n - 1; i >= 0; i--)
        {
            dp[i] = 1;
            int prev = 0; // value of s[i+1..j-1] from the previous row
            for (int j = i + 1; j < n; j++)
            {
                int old = dp[j]; // s[i+1..j]
                if (s[i] == s[j]) dp[j] = prev + 2;
                else dp[j] = Math.Max(dp[j], dp[j - 1]);
                prev = old;
            }
        }
        return dp[n - 1];
    }
}
