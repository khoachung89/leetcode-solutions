public class Solution
{
    public string ReversePrefix(string word, char ch)
    {
        int k = word.IndexOf(ch);
        if (k == -1) return word;
        var chars = word.ToCharArray();
        Array.Reverse(chars, 0, k + 1);
        return new string(chars);
    }
}
