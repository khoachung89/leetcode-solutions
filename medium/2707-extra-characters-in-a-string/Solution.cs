public class Solution
{
    public int MinExtraChar(string s, string[] dictionary)
    {
        var words = new HashSet<string>(dictionary);
        int n = s.Length;
        // dp[i] = fewest extra characters in the suffix s[i:]
        var dp = new int[n + 1];
        for (int i = n - 1; i >= 0; i--)
        {
            int best = dp[i + 1] + 1; // s[i] is left over
            for (int j = i + 1; j <= n; j++)
            {
                if (words.Contains(s.Substring(i, j - i))) best = Math.Min(best, dp[j]);
            }
            dp[i] = best;
        }
        return dp[0];
    }
}
