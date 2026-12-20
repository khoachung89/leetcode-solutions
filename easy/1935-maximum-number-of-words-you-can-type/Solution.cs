public class Solution
{
    public int CanBeTypedWords(string text, string brokenLetters)
    {
        var broken = new bool[26];
        foreach (char c in brokenLetters) broken[c - 'a'] = true;
        int count = 0;
        foreach (string word in text.Split(' '))
        {
            bool ok = true;
            foreach (char c in word)
            {
                if (broken[c - 'a']) { ok = false; break; }
            }
            if (ok) count++;
        }
        return count;
    }
}
