public class Solution
{
    public int LongestPalindrome(string s, string t)
    {
        int n = s.Length, m = t.Length;
        int[] startS = PalStart(s);
        int[] endT = PalEnd(t);
        int best = Math.Max(startS.Max(), endT.Max());

        // d[i][j]: largest k with s[i - p] == t[j + p] for p < k
        var prev = new int[m + 1];
        for (int i = 0; i < n; i++)
        {
            var cur = new int[m + 1];
            for (int j = m - 1; j >= 0; j--)
            {
                if (s[i] != t[j]) continue;
                int k = prev[j + 1] + 1;
                cur[j] = k;
                int extra = startS[i + 1];
                if (j > 0 && endT[j - 1] > extra) extra = endT[j - 1];
                best = Math.Max(best, 2 * k + extra);
            }
            prev = cur;
        }
        return best;
    }

    // start[i]: longest palindrome starting at i (start[L] = 0)
    private static int[] PalStart(string w)
    {
        int L = w.Length;
        var start = new int[L + 1];
        for (int c = 0; c < 2 * L - 1; c++)
            for (int lo = c / 2, hi = c / 2 + c % 2; lo >= 0 && hi < L && w[lo] == w[hi]; lo--, hi++)
                start[lo] = Math.Max(start[lo], hi - lo + 1);
        return start;
    }

    // end[i]: longest palindrome ending at i
    private static int[] PalEnd(string w)
    {
        int L = w.Length;
        var end = new int[L];
        for (int c = 0; c < 2 * L - 1; c++)
            for (int lo = c / 2, hi = c / 2 + c % 2; lo >= 0 && hi < L && w[lo] == w[hi]; lo--, hi++)
                end[hi] = Math.Max(end[hi], hi - lo + 1);
        return end;
    }
}
