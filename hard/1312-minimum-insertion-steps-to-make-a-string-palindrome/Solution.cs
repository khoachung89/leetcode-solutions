public class Solution
{
    public int MinInsertions(string s)
    {
        // dp[j] (for the current i) = fewest insertions that make s[i..j] a palindrome.
        int n = s.Length;
        if (n == 0) return 0;
        var dp = new int[n];
        for (int i = n - 2; i >= 0; i--)
        {
            int prevDiag = 0; // dp[i+1][j-1] from the row below
            for (int j = i + 1; j < n; j++)
            {
                int below = dp[j]; // dp[i+1][j]
                if (s[i] == s[j]) dp[j] = prevDiag;
                else dp[j] = 1 + Math.Min(below, dp[j - 1]); // dp[j-1] is already dp[i][j-1]
                prevDiag = below;
            }
        }
        return dp[n - 1];
    }
}
