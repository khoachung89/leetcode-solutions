public class Solution
{
    public bool CanConstruct(string ransomNote, string magazine)
    {
        if (ransomNote.Length > magazine.Length) return false;
        var count = new int[26]; // letters still available from the magazine
        foreach (char ch in magazine) count[ch - 'a']++;
        foreach (char ch in ransomNote)
        {
            if (--count[ch - 'a'] < 0) return false;
        }
        return true;
    }
}
