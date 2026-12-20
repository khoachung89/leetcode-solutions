public class Solution
{
    public int MaxPalindromes(string s, int k)
    {
        // Any palindrome of length >= k contains, around the same centre, one of
        // length k or k + 1 that ends no later. So only those two lengths matter,
        // and greedily taking the piece that ends first is optimal.
        int n = s.Length;
        int count = 0;
        int i = 0;
        while (i + k <= n)
        {
            if (IsPal(s, i, i + k - 1))
            {
                count++;
                i += k;
            }
            else if (i + k + 1 <= n && IsPal(s, i, i + k))
            {
                count++;
                i += k + 1;
            }
            else
            {
                i++;
            }
        }
        return count;
    }

    private static bool IsPal(string s, int lo, int hi) // s[lo..hi] inclusive
    {
        while (lo < hi)
        {
            if (s[lo++] != s[hi--]) return false;
        }
        return true;
    }
}
