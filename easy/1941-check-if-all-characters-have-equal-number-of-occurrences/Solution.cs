public class Solution
{
    public bool AreOccurrencesEqual(string s)
    {
        var counts = new int[26];
        foreach (char ch in s) counts[ch - 'a']++;
        int target = 0;
        foreach (int c in counts)
        {
            if (c == 0) continue;
            if (target == 0) target = c;
            else if (c != target) return false;
        }
        return true;
    }
}
