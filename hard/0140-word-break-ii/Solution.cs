public class Solution
{
    public IList<string> WordBreak(string s, IList<string> wordDict)
    {
        var words = new HashSet<string>(wordDict);
        var memo = new Dictionary<int, List<string>>();
        return SentencesFrom(s, 0, words, memo);
    }

    // All ways to split the suffix s[start..] into words.
    private static List<string> SentencesFrom(string s, int start, HashSet<string> words,
                                              Dictionary<int, List<string>> memo)
    {
        if (start == s.Length) return new List<string> { "" };
        if (memo.TryGetValue(start, out var cached)) return cached;
        var result = new List<string>();
        for (int end = start + 1; end <= s.Length; end++)
        {
            string word = s.Substring(start, end - start);
            if (!words.Contains(word)) continue;
            foreach (string rest in SentencesFrom(s, end, words, memo))
                result.Add(rest.Length > 0 ? word + " " + rest : word);
        }
        memo[start] = result;
        return result;
    }
}
