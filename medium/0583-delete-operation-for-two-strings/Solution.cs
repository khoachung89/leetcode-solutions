public class Solution
{
    public int MinDistance(string word1, string word2)
    {
        // Keep the longest common subsequence; delete everything else.
        int m = word1.Length, n = word2.Length;
        var dp = new int[n + 1]; // dp[j] = LCS of word1[:i] and word2[:j]
        for (int i = 1; i <= m; i++)
        {
            int diag = 0; // dp[i-1][j-1]
            for (int j = 1; j <= n; j++)
            {
                int up = dp[j]; // dp[i-1][j]
                dp[j] = word1[i - 1] == word2[j - 1] ? diag + 1 : Math.Max(up, dp[j - 1]);
                diag = up;
            }
        }
        return m + n - 2 * dp[n];
    }
}
