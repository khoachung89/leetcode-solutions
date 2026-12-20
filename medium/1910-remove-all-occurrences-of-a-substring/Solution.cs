using System.Text;

public class Solution
{
    public string RemoveOccurrences(string s, string part)
    {
        // Build the result like a stack; whenever its end spells `part`, pop it.
        int k = part.Length;
        var sb = new StringBuilder(s.Length);
        foreach (char ch in s)
        {
            sb.Append(ch);
            if (sb.Length >= k && ch == part[k - 1])
            {
                bool match = true;
                for (int j = 0; j < k; j++)
                {
                    if (sb[sb.Length - k + j] != part[j]) { match = false; break; }
                }
                if (match) sb.Length -= k;
            }
        }
        return sb.ToString();
    }
}
