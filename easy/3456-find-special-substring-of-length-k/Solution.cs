public class Solution
{
    public bool HasSpecialSubstring(string s, int k)
    {
        int i = 0;
        while (i < s.Length)
        {
            int j = i;
            while (j < s.Length && s[j] == s[i]) j++;
            if (j - i == k) return true; // a maximal run of exactly k equal characters
            i = j;
        }
        return false;
    }
}
