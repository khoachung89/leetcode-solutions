public class Solution
{
    public bool IsMatch(string s, string p)
    {
        int m = s.Length, n = p.Length;
        // dp[i, j]: does the suffix s[i..] match the suffix p[j..]?
        var dp = new bool[m + 1, n + 1];
        dp[m, n] = true; // empty string matches empty pattern
        for (int i = m; i >= 0; i--)
        {
            for (int j = n - 1; j >= 0; j--)
            {
                bool first = i < m && (p[j] == s[i] || p[j] == '.');
                if (j + 1 < n && p[j + 1] == '*')
                {
                    // Skip "x*" entirely, or use it to eat one character and stay on it.
                    dp[i, j] = dp[i, j + 2] || (first && dp[i + 1, j]);
                }
                else
                {
                    dp[i, j] = first && dp[i + 1, j + 1];
                }
            }
        }
        return dp[0, 0];
    }
}
