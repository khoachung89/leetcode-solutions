public class Solution
{
    public int RemovePalindromeSub(string s)
    {
        if (s.Length == 0) return 0;
        for (int i = 0, j = s.Length - 1; i < j; i++, j--)
        {
            if (s[i] != s[j]) return 2;
        }
        return 1;
    }
}
