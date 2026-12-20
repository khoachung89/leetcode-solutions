public class Solution
{
    public string ReverseWords(string s)
    {
        // Words are separated by single spaces: reverse each one in place.
        char[] chars = s.ToCharArray();
        int start = 0;
        for (int i = 0; i <= chars.Length; i++)
        {
            if (i == chars.Length || chars[i] == ' ')
            {
                Array.Reverse(chars, start, i - start);
                start = i + 1;
            }
        }
        return new string(chars);
    }
}
