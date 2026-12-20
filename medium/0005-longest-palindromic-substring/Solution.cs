public class Solution
{
    public string LongestPalindrome(string s)
    {
        int start = 0, length = 0;
        for (int c = 0; c < s.Length; c++)
        {
            Expand(s, c, c, ref start, ref length);     // odd length, centre on a character
            Expand(s, c, c + 1, ref start, ref length); // even length, centre between two characters
        }
        return s.Substring(start, length);
    }

    private static void Expand(string s, int lo, int hi, ref int start, ref int length)
    {
        // Grow outwards while both ends match.
        while (lo >= 0 && hi < s.Length && s[lo] == s[hi])
        {
            lo--;
            hi++;
        }
        if (hi - lo - 1 > length)
        {
            start = lo + 1;
            length = hi - lo - 1;
        }
    }
}
