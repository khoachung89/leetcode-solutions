public class Solution
{
    public int CountSubstrings(string s)
    {
        int n = s.Length, total = 0;
        for (int center = 0; center < 2 * n - 1; center++) // n odd centers and n - 1 even centers
        {
            int lo = center / 2, hi = lo + center % 2;
            while (lo >= 0 && hi < n && s[lo] == s[hi])
            {
                total++; // s[lo..hi] is a palindrome; try one step wider
                lo--;
                hi++;
            }
        }
        return total;
    }
}
