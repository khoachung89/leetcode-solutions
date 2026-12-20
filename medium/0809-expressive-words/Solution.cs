public class Solution
{
    public int ExpressiveWords(string s, string[] words)
    {
        bool Stretchy(string word)
        {
            int i = 0, j = 0;
            while (i < s.Length && j < word.Length)
            {
                if (s[i] != word[j]) return false;
                char ch = s[i];
                int i0 = i, j0 = j;
                while (i < s.Length && s[i] == ch) i++;
                while (j < word.Length && word[j] == ch) j++;
                int runS = i - i0, runW = j - j0;
                // A run may only grow, and only to a length of 3 or more.
                if (runS < runW || (runS != runW && runS < 3)) return false;
            }
            return i == s.Length && j == word.Length;
        }
        return words.Count(Stretchy);
    }
}
