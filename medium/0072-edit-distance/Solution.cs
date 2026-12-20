public class Solution
{
    public int MinDistance(string word1, string word2)
    {
        int m = word1.Length, n = word2.Length;
        // dp[j] = edits to turn the current prefix of word1 into word2[0..j).
        var dp = new int[n + 1];
        for (int j = 0; j <= n; j++) dp[j] = j; // empty prefix: insert j characters
        for (int i = 1; i <= m; i++)
        {
            int diag = dp[0]; // dp[i-1][j-1]
            dp[0] = i; // delete all i characters
            for (int j = 1; j <= n; j++)
            {
                int up = dp[j]; // dp[i-1][j]
                if (word1[i - 1] == word2[j - 1])
                {
                    dp[j] = diag; // last characters match: no edit needed
                }
                else
                {
                    // replace (diag), delete from word1 (up), insert into word1 (left)
                    dp[j] = 1 + Math.Min(diag, Math.Min(up, dp[j - 1]));
                }
                diag = up;
            }
        }
        return dp[n];
    }
}
