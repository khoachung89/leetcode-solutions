using System.Text;

public class Solution
{
    public string FreqAlphabets(string s)
    {
        var sb = new StringBuilder();
        int i = 0;
        while (i < s.Length)
        {
            int code;
            // A '#' two places ahead means a two-digit code (10# .. 26#).
            if (i + 2 < s.Length && s[i + 2] == '#')
            {
                code = (s[i] - '0') * 10 + (s[i + 1] - '0');
                i += 3;
            }
            else
            {
                code = s[i] - '0';
                i += 1;
            }
            sb.Append((char)('a' + code - 1));
        }
        return sb.ToString();
    }
}
