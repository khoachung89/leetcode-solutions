public class Solution
{
    public string MakeSmallestPalindrome(string s)
    {
        var chars = s.ToCharArray();
        for (int i = 0, j = chars.Length - 1; i < j; i++, j--)
        {
            // One change fixes a mismatched pair; keep the smaller letter.
            char smaller = chars[i] < chars[j] ? chars[i] : chars[j];
            chars[i] = smaller;
            chars[j] = smaller;
        }
        return new string(chars);
    }
}
