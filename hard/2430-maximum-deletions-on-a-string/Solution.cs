public class Solution
{
    public int DeleteString(string s)
    {
        int n = s.Length;
        bool allSame = true;
        for (int i = 1; i < n; i++) if (s[i] != s[0]) { allSame = false; break; }
        if (allSame) return n;
        // nxt[j] = lcp of suffixes i+1 and j; cur = row for suffix i.
        var nxt = new int[n + 1];
        var cur = new int[n + 1];
        var dp = new int[n + 1];
        for (int i = n - 1; i >= 0; i--)
        {
            Array.Clear(cur, 0, cur.Length);
            int best = 1;
            for (int j = n - 1; j > i; j--)
            {
                if (s[j] == s[i])
                {
                    int l = nxt[j + 1] + 1;
                    cur[j] = l;
                    if (l >= j - i && dp[j] + 1 > best) best = dp[j] + 1;
                }
            }
            dp[i] = best;
            (nxt, cur) = (cur, nxt);
        }
        return dp[0];
    }
}
