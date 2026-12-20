public class Solution
{
    public IList<string> SplitWordsBySeparator(IList<string> words, char separator)
    {
        var result = new List<string>();
        foreach (string w in words)
        {
            // drop the empty pieces
            result.AddRange(w.Split(separator, StringSplitOptions.RemoveEmptyEntries));
        }
        return result;
    }
}
