public class Solution
{
    public string[] UncommonFromSentences(string s1, string s2)
    {
        // A word is uncommon exactly when it appears once across both sentences together.
        var counts = new Dictionary<string, int>();
        foreach (var w in (s1 + " " + s2).Split(' ', StringSplitOptions.RemoveEmptyEntries))
            counts[w] = counts.GetValueOrDefault(w) + 1;
        return counts.Where(kv => kv.Value == 1).Select(kv => kv.Key).ToArray();
    }
}
