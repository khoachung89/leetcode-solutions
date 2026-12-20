using System.Text;

public class Solution
{
    public string Evaluate(string s, IList<IList<string>> knowledge)
    {
        var known = new Dictionary<string, string>();
        foreach (var pair in knowledge) known[pair[0]] = pair[1];
        var sb = new StringBuilder();
        int i = 0;
        while (i < s.Length)
        {
            if (s[i] == '(')
            {
                int j = s.IndexOf(')', i);
                sb.Append(known.TryGetValue(s.Substring(i + 1, j - i - 1), out var v) ? v : "?");
                i = j + 1;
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
