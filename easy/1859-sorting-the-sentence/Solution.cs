public class Solution
{
    public string SortSentence(string s)
    {
        var words = s.Split(' ');
        var result = new string[words.Length];
        foreach (var w in words)
        {
            result[w[w.Length - 1] - '1'] = w.Substring(0, w.Length - 1); // last char is the 1-based position
        }
        return string.Join(" ", result);
    }
}
