public class Solution
{
    public int MinimumScore(string s, string t)
    {
        int n = s.Length, m = t.Length;
        // suf[j] = largest start in s such that t[j:] is a subsequence of s[suf[j]:]; -1 if impossible.
        var suf = new int[m + 1];
        Array.Fill(suf, -1);
        suf[m] = n;
        int j = m - 1;
        for (int i = n - 1; i >= 0; i--)
        {
            if (j >= 0 && s[i] == t[j]) suf[j--] = i;
        }
        int k = j + 1; // smallest j with t[j:] matchable
        if (k == 0) return 0; // t is already a subsequence of s
        int best = k; // remove t[0..k-1]
        int r = k, pos = 0;
        for (int i = 0; i < m; i++) // keep prefix t[0..i], matched greedily from the left
        {
            while (pos < n && s[pos] != t[i]) pos++;
            if (pos == n) break;
            r = Math.Max(r, i + 1);
            while (suf[r] <= pos) r++; // suffix must start after the prefix's last match
            best = Math.Min(best, r - i - 1); // remove t[i+1 .. r-1]
            pos++;
        }
        return best;
    }
}
