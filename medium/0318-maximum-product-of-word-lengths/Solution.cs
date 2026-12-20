public class Solution
{
    public int MaxProduct(string[] words)
    {
        // One 26-bit mask per word: bit k is set when the word contains letter k.
        var masks = new int[words.Length];
        for (int i = 0; i < words.Length; i++)
            foreach (char ch in words[i]) masks[i] |= 1 << (ch - 'a');

        int best = 0;
        for (int i = 0; i < words.Length; i++)
            for (int j = i + 1; j < words.Length; j++)
                if ((masks[i] & masks[j]) == 0) // no common letter
                    best = Math.Max(best, words[i].Length * words[j].Length);
        return best;
    }
}
