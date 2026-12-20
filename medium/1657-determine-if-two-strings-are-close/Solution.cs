public class Solution
{
    public bool CloseStrings(string word1, string word2)
    {
        if (word1.Length != word2.Length) return false;
        var c1 = new int[26];
        var c2 = new int[26];
        foreach (char ch in word1) c1[ch - 'a']++;
        foreach (char ch in word2) c2[ch - 'a']++;
        // Same set of letters present
        for (int i = 0; i < 26; i++)
        {
            if ((c1[i] == 0) != (c2[i] == 0)) return false;
        }
        // Same multiset of frequencies
        Array.Sort(c1);
        Array.Sort(c2);
        for (int i = 0; i < 26; i++) if (c1[i] != c2[i]) return false;
        return true;
    }
}
