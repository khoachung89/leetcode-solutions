using System.Text;

public class Solution
{
    public string SortString(string s)
    {
        var count = new int[26];
        foreach (char ch in s) count[ch - 'a']++;
        var sb = new StringBuilder(s.Length);
        // Alternate an upward sweep a..z and a downward sweep z..a,
        // taking one copy of every letter that still has copies left.
        while (sb.Length < s.Length)
        {
            for (int i = 0; i < 26; i++)
                if (count[i] > 0) { count[i]--; sb.Append((char)('a' + i)); }
            for (int i = 25; i >= 0; i--)
                if (count[i] > 0) { count[i]--; sb.Append((char)('a' + i)); }
        }
        return sb.ToString();
    }
}
