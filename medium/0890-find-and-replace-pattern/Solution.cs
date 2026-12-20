public class Solution
{
    public IList<string> FindAndReplacePattern(string[] words, string pattern)
    {
        var result = new List<string>();
        foreach (var word in words)
            if (word.Length == pattern.Length && Matches(word, pattern)) result.Add(word);
        return result;
    }

    private static bool Matches(string word, string pattern)
    {
        // A valid letter mapping is a bijection: check both directions.
        var fwd = new Dictionary<char, char>();
        var back = new Dictionary<char, char>();
        for (int i = 0; i < word.Length; i++)
        {
            char w = word[i], p = pattern[i];
            if (!fwd.TryAdd(w, p) && fwd[w] != p) return false;
            if (!back.TryAdd(p, w) && back[p] != w) return false;
        }
        return true;
    }
}
