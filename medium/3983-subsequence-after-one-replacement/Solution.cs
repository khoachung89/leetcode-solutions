public class Solution
{
    public bool CanMakeSubsequence(string s, string t)
    {
        int m = s.Length, n = t.Length;
        if (m > n) return false;
        // pre[i]: first free index of t after greedily matching s[:i] from the left (n + 1 = impossible)
        var pre = new int[m + 1];
        Array.Fill(pre, n + 1);
        pre[0] = 0;
        for (int i = 0, j = 0; i < m; i++)
        {
            while (j < n && t[j] != s[i]) j++;
            if (j == n) break;
            pre[i + 1] = ++j;
        }
        if (pre[m] <= n) return true; // already a subsequence
        // suf[i]: latest start in t where s[i:] can still be matched from the right (-1 = impossible)
        var suf = new int[m + 1];
        Array.Fill(suf, -1);
        suf[m] = n;
        for (int i = m - 1, j = n - 1; i >= 0; i--)
        {
            while (j >= 0 && t[j] != s[i]) j--;
            if (j < 0) break;
            suf[i] = j--;
        }
        // replace s[i]: it may take any single free slot strictly between the two matched parts
        for (int i = 0; i < m; i++)
            if (pre[i] < n && suf[i + 1] > pre[i]) return true;
        return false;
    }
}
