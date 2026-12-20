public class Solution
{
    public string ReverseVowels(string s)
    {
        var vowels = new HashSet<char>("aeiouAEIOU");
        var chars = s.ToCharArray(); // strings are immutable, so work on an array
        int i = 0, j = chars.Length - 1;
        while (i < j)
        {
            if (!vowels.Contains(chars[i])) i++;
            else if (!vowels.Contains(chars[j])) j--;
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
