public class Solution
{
    public int AlmostPalindromic(string s)
    {
        int n = s.Length;
        // expand while the ends match; returns the first mismatching pair (l, r)
        (int, int) Expand(int l, int r)
        {
            while (l >= 0 && r < n && s[l] == s[r])
            {
                l--;
                r++;
            }
            return (l, r);
        }
        int best = 0;
        for (int c = 0; c < 2 * n - 1; c++)
        {
            var (l, r) = Expand(c >> 1, (c + 1) >> 1);
            if (l < 0 && r >= n)
            {
                best = Math.Max(best, n); // whole string is a palindrome
                continue;
            }
            if (l >= 0)
            {
                var (l2, r2) = Expand(l - 1, r); // remove s[l]
                best = Math.Max(best, r2 - l2 - 1);
            }
            if (r < n)
            {
                var (l2, r2) = Expand(l, r + 1); // remove s[r]
                best = Math.Max(best, r2 - l2 - 1);
            }
        }
        return best;
    }
}
