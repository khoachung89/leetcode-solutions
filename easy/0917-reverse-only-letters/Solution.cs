public class Solution
{
    public string ReverseOnlyLetters(string s)
    {
        var chars = s.ToCharArray();
        int i = 0, j = chars.Length - 1;
        while (i < j)
        {
            if (!char.IsLetter(chars[i])) i++;
            else if (!char.IsLetter(chars[j])) j--;
            else
            {
                (chars[i], chars[j]) = (chars[j], chars[i]);
                i++;
                j--;
            }
        }
        return new string(chars);
    }
}
