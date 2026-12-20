public class Solution
{
    public string ReplaceDigits(string s)
    {
        var chars = s.ToCharArray();
        for (int i = 1; i < chars.Length; i += 2)
            chars[i] = (char)(chars[i - 1] + (chars[i] - '0')); // shift the letter before it
        return new string(chars);
    }
}
