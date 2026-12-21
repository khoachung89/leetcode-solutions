public class Solution
{
    public int NumberOfSpecialChars(string word)
    {
        var lastLower = new int[26];  // last index of each lowercase letter
        var firstUpper = new int[26]; // first index of each uppercase letter
        Array.Fill(lastLower, -1);
        Array.Fill(firstUpper, -1);
        for (int i = 0; i < word.Length; i++)
        {
            char ch = word[i];
            if (char.IsLower(ch)) lastLower[ch - 'a'] = i;
            else if (firstUpper[ch - 'A'] == -1) firstUpper[ch - 'A'] = i;
        }
        int count = 0;
        for (int c = 0; c < 26; c++)
        {
            if (lastLower[c] != -1 && firstUpper[c] != -1 && lastLower[c] < firstUpper[c]) count++;
        }
        return count;
    }
}
