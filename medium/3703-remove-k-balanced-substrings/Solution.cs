using System.Text;

public class Solution
{
    public string RemoveSubstring(string s, int k)
    {
        // stack of maximal runs of equal characters
        var chars = new List<char>();
        var counts = new List<int>();
        foreach (char c in s)
        {
            int n = chars.Count;
            if (n > 0 && chars[n - 1] == c) counts[n - 1]++;
            else { chars.Add(c); counts.Add(1); n++; }
            // a run of exactly k ')' just formed on top of at least k '('
            if (c == ')' && counts[n - 1] == k && n >= 2 && counts[n - 2] >= k)
            {
                chars.RemoveAt(n - 1); counts.RemoveAt(n - 1);
                counts[n - 2] -= k;
                if (counts[n - 2] == 0) { chars.RemoveAt(n - 2); counts.RemoveAt(n - 2); }
            }
        }
        var sb = new StringBuilder();
        for (int i = 0; i < chars.Count; i++) sb.Append(chars[i], counts[i]);
        return sb.ToString();
    }
}
