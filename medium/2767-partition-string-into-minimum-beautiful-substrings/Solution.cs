public class Solution
{
    public int MinimumBeautifulSubstrings(string s)
    {
        var powers = new HashSet<int>();
        for (int p = 1; p < (1 << 15); p *= 5) powers.Add(p);
        int n = s.Length;
        int inf = n + 1;
        var dp = new int[n + 1]; // dp[i] = fewest pieces for s[0..i)
        Array.Fill(dp, inf);
        dp[0] = 0;
        for (int j = 0; j < n; j++)
        {
            if (dp[j] == inf || s[j] == '0') continue; // unreachable, or leading zero
            int value = 0;
            for (int i = j; i < n; i++)
            {
                value = value * 2 + (s[i] == '1' ? 1 : 0);
                if (powers.Contains(value)) dp[i + 1] = Math.Min(dp[i + 1], dp[j] + 1);
            }
        }
        return dp[n] == inf ? -1 : dp[n];
    }
}
