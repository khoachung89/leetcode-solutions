public class Solution
{
    public string FindLongestWord(string s, IList<string> dictionary)
    {
        string best = "";
        foreach (string word in dictionary)
        {
            // Only test words that would beat the current best: longer, or same length and smaller.
            if (word.Length > best.Length ||
                (word.Length == best.Length && string.CompareOrdinal(word, best) < 0))
            {
                if (Fits(s, word)) best = word;
            }
        }
        return best;
    }

    private static bool Fits(string s, string word)
    {
        int i = 0; // next letter of word to match
        foreach (char ch in s) if (i < word.Length && word[i] == ch) i++;
        return i == word.Length;
    }
}
