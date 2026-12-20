public class Solution
{
    public IList<string> FindAllConcatenatedWordsInADict(string[] words)
    {
        // Short to long: a concatenated word is built only from strictly shorter words.
        var sorted = words.OrderBy(w => w.Length).ToArray();
        var known = new HashSet<string>();
        var result = new List<string>();
        foreach (var word in sorted)
        {
            if (word.Length > 0 && CanBuild(word, known)) result.Add(word);
            known.Add(word);
        }
        return result;
    }

    private static bool CanBuild(string word, HashSet<string> known)
    {
        if (known.Count == 0) return false;
        int n = word.Length;
        var ok = new bool[n + 1]; // ok[i]: word[..i] splits into known words
        ok[0] = true;
        for (int i = 1; i <= n; i++)
        {
            for (int j = 0; j < i; j++)
            {
                if (ok[j] && known.Contains(word.Substring(j, i - j)))
                {
                    ok[i] = true;
                    break;
                }
            }
        }
        return ok[n];
    }
}
