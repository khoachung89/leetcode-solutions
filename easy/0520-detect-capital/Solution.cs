public class Solution
{
    public bool DetectCapitalUse(string word)
    {
        int caps = 0;
        foreach (char ch in word) if (ch >= 'A' && ch <= 'Z') caps++;
        bool firstUpper = word[0] >= 'A' && word[0] <= 'Z';
        // All capitals, no capitals, or exactly one capital that is the first letter.
        return caps == word.Length || caps == 0 || (caps == 1 && firstUpper);
    }
}
