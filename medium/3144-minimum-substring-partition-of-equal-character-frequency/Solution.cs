public class Solution
{
    public int MinimumSubstringsInPartition(string s)
    {
        int n = s.Length;
        var dp = new int[n + 1]; // dp[i]: fewest pieces for s[0..i)
        Array.Fill(dp, n);
        dp[0] = 0;
        var cnt = new int[26];
        for (int i = 1; i <= n; i++)
        {
            Array.Clear(cnt);
            int distinct = 0, most = 0;
            for (int j = i - 1; j >= 0; j--)
            {
                int c = s[j] - 'a';
                if (cnt[c] == 0) distinct++;
                cnt[c]++;
                if (cnt[c] > most) most = cnt[c];
                if (most * distinct == i - j && dp[j] + 1 < dp[i]) dp[i] = dp[j] + 1;
            }
        }
        return dp[n];
    }
}
