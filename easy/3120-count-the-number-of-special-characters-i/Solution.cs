public class Solution
{
    public int NumberOfSpecialChars(string word)
    {
        var seen = new HashSet<char>(word);
        int count = 0;
        for (char c = 'a'; c <= 'z'; c++)
            if (seen.Contains(c) && seen.Contains(char.ToUpper(c))) count++;
        return count;
    }
}
