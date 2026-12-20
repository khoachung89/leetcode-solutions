public class Solution
{
    public bool CheckAlmostEquivalent(string word1, string word2)
    {
        var diff = new int[26]; // count in word1 minus count in word2, per letter
        foreach (char ch in word1) diff[ch - 'a']++;
        foreach (char ch in word2) diff[ch - 'a']--;
        foreach (int d in diff)
            if (Math.Abs(d) > 3) return false;
        return true;
    }
}
