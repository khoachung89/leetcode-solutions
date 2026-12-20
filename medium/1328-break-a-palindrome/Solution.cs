public class Solution
{
    public string BreakPalindrome(string palindrome)
    {
        int n = palindrome.Length;
        if (n == 1) return "";
        char[] chars = palindrome.ToCharArray();
        for (int i = 0; i < n / 2; i++)
        {
            if (chars[i] != 'a')
            {
                chars[i] = 'a';
                return new string(chars);
            }
        }
        chars[n - 1] = 'b';
        return new string(chars);
    }
}
