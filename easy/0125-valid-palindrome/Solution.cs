public class Solution
{
    public bool IsPalindrome(string s)
    {
        int i = 0, j = s.Length - 1;
        while (i < j)
        {
            if (!char.IsLetterOrDigit(s[i])) i++; // skip spaces and punctuation on the left
            else if (!char.IsLetterOrDigit(s[j])) j--; // ... and on the right
            else if (char.ToLowerInvariant(s[i]) != char.ToLowerInvariant(s[j])) return false;
            else
            {
                i++;
                j--;
            }
        }
        return true;
    }
}
