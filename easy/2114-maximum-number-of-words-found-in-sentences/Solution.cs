public class Solution
{
    public int MostWordsFound(string[] sentences)
    {
        int best = 0;
        foreach (var s in sentences)
        {
            int words = 1; // single spaces separate words: words = spaces + 1
            foreach (char ch in s) if (ch == ' ') words++;
            best = Math.Max(best, words);
        }
        return best;
    }
}
