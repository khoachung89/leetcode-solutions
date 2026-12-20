public class Solution
{
    public int LongestCommonSubsequence(string text1, string text2)
    {
        if (text2.Length > text1.Length) (text1, text2) = (text2, text1);
        int n = text2.Length;
        var dp = new int[n + 1];
        foreach (char ch in text1)
        {
            int diag = 0;
            for (int j = 1; j <= n; j++)
            {
                int above = dp[j];
                if (ch == text2[j - 1]) dp[j] = diag + 1;
                else if (dp[j - 1] > dp[j]) dp[j] = dp[j - 1];
                diag = above;
            }
        }
        return dp[n];
    }
}
