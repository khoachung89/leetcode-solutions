public class Solution
{
    public bool WordPattern(string pattern, string s)
    {
        string[] words = s.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        if (words.Length != pattern.Length) return false;
        // The mapping must be a bijection, so check it in both directions.
        var charToWord = new Dictionary<char, string>();
        var wordToChar = new Dictionary<string, char>();
        for (int i = 0; i < words.Length; i++)
        {
            char ch = pattern[i];
            string word = words[i];
            if (!charToWord.TryAdd(ch, word) && charToWord[ch] != word) return false;
            if (!wordToChar.TryAdd(word, ch) && wordToChar[word] != ch) return false;
        }
        return true;
    }
}
