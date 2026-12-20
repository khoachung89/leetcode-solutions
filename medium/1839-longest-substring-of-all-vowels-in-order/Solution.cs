public class Solution
{
    public int LongestBeautifulSubstring(string word)
    {
        int best = 0, length = 1, distinct = 1; // current non-decreasing run and its vowel kinds
        for (int i = 1; i < word.Length; i++)
        {
            if (word[i] >= word[i - 1])
            {
                length++;
                if (word[i] > word[i - 1]) distinct++;
            }
            else
            {
                length = 1;
                distinct = 1;
            }
            if (distinct == 5) best = Math.Max(best, length);
        }
        return best;
    }
}
