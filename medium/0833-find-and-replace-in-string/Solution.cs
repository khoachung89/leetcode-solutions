using System.Text;

public class Solution
{
    public string FindReplaceString(string s, int[] indices, string[] sources, string[] targets)
    {
        // match[i] = the operation that replaces at position i (or -1).
        // All checks look at the original string, so they are done first.
        var match = new int[s.Length];
        Array.Fill(match, -1);
        for (int op = 0; op < indices.Length; op++)
        {
            int at = indices[op];
            if (at + sources[op].Length <= s.Length
                && string.CompareOrdinal(s, at, sources[op], 0, sources[op].Length) == 0)
            {
                match[at] = op;
            }
        }
        var sb = new StringBuilder();
        int i = 0;
        while (i < s.Length)
        {
            int op = match[i];
            if (op >= 0)
            {
                sb.Append(targets[op]);
                i += sources[op].Length;
            }
            else
            {
                sb.Append(s[i]);
                i++;
            }
        }
        return sb.ToString();
    }
}
