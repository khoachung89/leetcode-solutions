public class Solution
{
    public int LongestPalindrome(string s, string t)
    {
        int n = s.Length, m = t.Length;
        var startS = new int[n + 1]; // longest palindrome in s starting at i
        var endT = new int[m]; // longest palindrome in t ending at j

        for (int c = 0; c < n; c++)
        {
            for (int w = 0; w < 2; w++)
            {
                int lo = c, hi = c + w;
                while (lo >= 0 && hi < n && s[lo] == s[hi])
                {
                    startS[lo] = Math.Max(startS[lo], hi - lo + 1);
                    lo--;
                    hi++;
                }
            }
        }
        for (int c = 0; c < m; c++)
        {
            for (int w = 0; w < 2; w++)
            {
                int lo = c, hi = c + w;
                while (lo >= 0 && hi < m && t[lo] == t[hi])
                {
                    endT[hi] = Math.Max(endT[hi], hi - lo + 1);
                    lo--;
                    hi++;
                }
            }
        }

        int best = Math.Max(startS.Max(), m > 0 ? endT.Max() : 0);
        // match[i, j] = longest k with s[i..i+k-1] equal to t[j-k+1..j] reversed
        var match = new int[n + 1, m + 1];
        for (int i = n - 1; i >= 0; i--)
        {
            for (int j = 0; j < m; j++)
            {
                if (s[i] != t[j]) continue;
                int k = 1 + (j > 0 ? match[i + 1, j - 1] : 0);
                match[i, j] = k;
                // the mirrored halves, plus a palindrome right after them in s or right before them in t
                int middle = Math.Max(startS[i + k], j - k >= 0 ? endT[j - k] : 0);
                best = Math.Max(best, 2 * k + middle);
            }
        }
        return best;
    }
}
