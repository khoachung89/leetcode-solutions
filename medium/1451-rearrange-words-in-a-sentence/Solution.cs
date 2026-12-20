public class Solution
{
    public string ArrangeWords(string text)
    {
        // OrderBy is a stable sort: words of equal length keep their original order.
        var words = text.ToLowerInvariant().Split(' ').OrderBy(w => w.Length);
        string result = string.Join(" ", words);
        return char.ToUpperInvariant(result[0]) + result.Substring(1);
    }
}
