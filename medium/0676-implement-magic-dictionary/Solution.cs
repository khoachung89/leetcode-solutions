// Count every wildcard pattern (one letter replaced by '*') over the dictionary's words.
// A search word matches if some pattern of it is shared by a dictionary word other than itself.
public class MagicDictionary
{
    private readonly Dictionary<string, int> patterns = new(); // pattern -> number of distinct words that produce it
    private readonly HashSet<string> words = new();

    public MagicDictionary() { }

    public void BuildDict(string[] dictionary)
    {
        foreach (var w in dictionary)
        {
            if (!words.Add(w)) continue;
            for (int i = 0; i < w.Length; i++)
            {
                var p = w.Substring(0, i) + "*" + w.Substring(i + 1);
                patterns[p] = patterns.GetValueOrDefault(p) + 1;
            }
        }
    }

    public bool Search(string searchWord)
    {
        int own = words.Contains(searchWord) ? 1 : 0; // the word itself matches every one of its patterns
        for (int i = 0; i < searchWord.Length; i++)
        {
            var p = searchWord.Substring(0, i) + "*" + searchWord.Substring(i + 1);
            if (patterns.GetValueOrDefault(p) > own) return true;
        }
        return false;
    }
}
