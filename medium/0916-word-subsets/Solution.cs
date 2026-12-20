public class Solution
{
    private static int[] Counts(string word)
    {
        var c = new int[26];
        foreach (char ch in word) c[ch - 'a']++;
        return c;
    }

    public IList<string> WordSubsets(string[] words1, string[] words2)
    {
        // need[c] = the most copies of letter c that any single word of words2 asks for
        var need = new int[26];
        foreach (var w in words2)
        {
            var c = Counts(w);
            for (int i = 0; i < 26; i++) need[i] = Math.Max(need[i], c[i]);
        }
        var result = new List<string>();
        foreach (var w in words1)
        {
            var have = Counts(w);
            bool ok = true;
            for (int i = 0; i < 26 && ok; i++) if (have[i] < need[i]) ok = false;
            if (ok) result.Add(w);
        }
        return result;
    }
}
