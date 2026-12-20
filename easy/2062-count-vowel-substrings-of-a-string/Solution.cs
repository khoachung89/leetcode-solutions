public class Solution
{
    public int CountVowelSubstrings(string word)
    {
        const string vowels = "aeiou";
        var last = new[] { -1, -1, -1, -1, -1 };
        int lastConsonant = -1;
        int total = 0;
        for (int i = 0; i < word.Length; i++)
        {
            int v = vowels.IndexOf(word[i]);
            if (v >= 0)
            {
                last[v] = i;
                total += Math.Max(0, last.Min() - lastConsonant);
            }
            else
            {
                lastConsonant = i;
            }
        }
        return total;
    }
}
