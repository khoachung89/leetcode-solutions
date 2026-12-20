public class Solution
{
    public int LongestPalindrome(string word1, string word2)
    {
        string s = word1 + word2;
        int n = s.Length, n1 = word1.Length;
        var dp = new int[n, n];
        int best = 0;
        for (int i = n - 1; i >= 0; i--)
        {
            dp[i, i] = 1;
            for (int j = i + 1; j < n; j++)
            {
                if (s[i] == s[j])
                {
                    dp[i, j] = dp[i + 1, j - 1] + 2;
                    if (i < n1 && j >= n1 && dp[i, j] > best) best = dp[i, j];
                }
                else
                {
                    dp[i, j] = Math.Max(dp[i + 1, j], dp[i, j - 1]);
                }
            }
        }
        return best;
    }
}
