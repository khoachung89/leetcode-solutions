public class Solution
{
    public int PalindromePartition(string s, int k)
    {
        int n = s.Length;
        // cost[i, j] = letters to change so that s[i..j] reads the same both ways.
        var cost = new int[n, n];
        for (int len = 2; len <= n; len++)
        {
            for (int i = 0; i + len - 1 < n; i++)
            {
                int j = i + len - 1;
                int inner = len > 2 ? cost[i + 1, j - 1] : 0;
                cost[i, j] = inner + (s[i] != s[j] ? 1 : 0);
            }
        }
        const int INF = int.MaxValue / 2;
        // dp[j] = fewest changes to cut the first j letters into the current number of parts.
        var dp = new int[n + 1];
        Array.Fill(dp, INF);
        for (int j = 1; j <= n; j++) dp[j] = cost[0, j - 1];
        for (int parts = 2; parts <= k; parts++)
        {
            var nxt = new int[n + 1];
            Array.Fill(nxt, INF);
            for (int j = parts; j <= n; j++)
            {
                // The last part is s[i..j-1]; the first i letters hold parts - 1 parts.
                for (int i = parts - 1; i < j; i++)
                {
                    int cand = dp[i] + cost[i, j - 1];
                    if (cand < nxt[j]) nxt[j] = cand;
                }
            }
            dp = nxt;
        }
        return dp[n];
    }
}
