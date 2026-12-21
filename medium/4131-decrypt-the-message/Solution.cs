using System.Text;

public class Solution
{
    public string DecryptMessage(string s)
    {
        var sb = new StringBuilder(s.Length);
        foreach (var token in s.Split(' '))
        {
            if (sb.Length > 0) sb.Append(' ');
            int hash = token.IndexOf('#');
            int shift = (int)(long.Parse(token.Substring(hash + 1)) % 26);
            for (int i = 0; i < hash; i++)
                sb.Append((char)((token[i] - 'a' - shift + 26) % 26 + 'a'));
        }
        return sb.ToString();
    }
}
