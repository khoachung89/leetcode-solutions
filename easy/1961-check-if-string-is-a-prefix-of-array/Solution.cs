public class Solution
{
    public bool IsPrefixString(string s, string[] words)
    {
        int pos = 0;
        foreach (string w in words)
        {
            // the next word must match s exactly at pos
            if (pos + w.Length > s.Length || string.CompareOrdinal(s, pos, w, 0, w.Length) != 0) return false;
            pos += w.Length;
            if (pos == s.Length) return true;
        }
        return false;
    }
}
