public class Solution
{
    public string ReorderSpaces(string text)
    {
        int spaces = text.Count(ch => ch == ' ');
        var words = text.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        if (words.Length == 1) return words[0] + new string(' ', spaces);
        int gap = spaces / (words.Length - 1);
        int extra = spaces % (words.Length - 1);
        return string.Join(new string(' ', gap), words) + new string(' ', extra);
    }
}
