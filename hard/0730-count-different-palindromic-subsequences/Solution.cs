public class Solution
{
    public int CountPalindromicSubsequences(string s)
    {
        const long MOD = 1_000_000_007;
        int n = s.Length;
        // nxt[i]: next index > i holding s[i]; prv[j]: previous index < j holding s[j]
        var nxt = new int[n];
        var prv = new int[n];
        var last = new int[128];
        Array.Fill(last, -1);
        for (int i = 0; i < n; i++) { prv[i] = last[s[i]]; last[s[i]] = i; }
        Array.Fill(last, n);
        for (int i = n - 1; i >= 0; i--) { nxt[i] = last[s[i]]; last[s[i]] = i; }

        // dp[i, j]: distinct non-empty palindromic subsequences of s[i..j]
        var dp = new long[n, n];
        long Get(int i, int j) => i <= j ? dp[i, j] : 0;
        for (int i = n - 1; i >= 0; i--)
        {
            dp[i, i] = 1;
            for (int j = i + 1; j < n; j++)
            {
                long val;
                if (s[i] != s[j])
                {
                    val = Get(i + 1, j) + Get(i, j - 1) - Get(i + 1, j - 1);
                }
                else
                {
                    long inner = Get(i + 1, j - 1);
                    int low = nxt[i], high = prv[j];
                    if (low > high) val = 2 * inner + 2;        // no s[i] strictly inside
                    else if (low == high) val = 2 * inner + 1;  // exactly one inside
                    else val = 2 * inner - Get(low + 1, high - 1); // two or more: remove the double count
                }
                dp[i, j] = ((val % MOD) + MOD) % MOD;
            }
        }
        return (int)dp[0, n - 1];
    }
}
