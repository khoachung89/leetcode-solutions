public class Solution
{
    public string TrimTrailingVowels(string s)
    {
        int end = s.Length;
        while (end > 0 && "aeiou".IndexOf(s[end - 1]) >= 0) end--;
        return s.Substring(0, end);
    }
}
