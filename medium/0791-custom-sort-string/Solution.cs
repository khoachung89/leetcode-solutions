using System.Text;

public class Solution
{
    public string CustomSortString(string order, string s)
    {
        // Counting sort with a custom alphabet: the letters of `order` first, in that order,
        // then every letter of s that order does not mention.
        var count = new int[26];
        foreach (char c in s) count[c - 'a']++;
        var sb = new StringBuilder(s.Length);
        foreach (char c in order)
        {
            sb.Append(c, count[c - 'a']);
            count[c - 'a'] = 0;
        }
        for (int c = 0; c < 26; c++) sb.Append((char)('a' + c), count[c]);
        return sb.ToString();
    }
}
