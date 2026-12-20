public class Solution
{
    public int IsPrefixOfWord(string sentence, string searchWord)
    {
        var words = sentence.Split(' ');
        for (int i = 0; i < words.Length; i++)
        {
            if (words[i].StartsWith(searchWord, StringComparison.Ordinal)) return i + 1; // 1-indexed
        }
        return -1;
    }
}
