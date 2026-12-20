public class Solution
{
    public int MinimumDeleteSum(string s1, string s2)
    {
        int n = s2.Length;
        // dp[j]: cheapest cost to make the current prefix of s1 and s2[:j] equal
        var dp = new int[n + 1];
        for (int j = 1; j <= n; j++) dp[j] = dp[j - 1] + s2[j - 1]; // empty s1 prefix
        foreach (char a in s1)
        {
            int diag = dp[0]; // old dp[j - 1] (row above, column to the left)
            dp[0] += a; // empty s2 prefix: delete all of this s1 prefix
            for (int j = 1; j <= n; j++)
            {
                int up = dp[j];
                char b = s2[j - 1];
                dp[j] = a == b ? diag : Math.Min(up + a, dp[j - 1] + b); // keep a match for free
                diag = up;
            }
        }
        return dp[n];
    }
}
