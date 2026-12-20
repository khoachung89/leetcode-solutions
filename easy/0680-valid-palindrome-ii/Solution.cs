public class Solution
{
    public bool ValidPalindrome(string s)
    {
        int i = 0, j = s.Length - 1;
        while (i < j)
        {
            // First mismatch: one of these two characters must go. Try both.
            if (s[i] != s[j]) return IsPal(s, i + 1, j) || IsPal(s, i, j - 1);
            i++;
            j--;
        }
        return true;
    }

    private static bool IsPal(string s, int i, int j)
    {
        while (i < j)
        {
            if (s[i] != s[j]) return false;
            i++;
            j--;
        }
        return true;
    }
}
