using System.Text;

public class Solution
{
    public string ReverseWords(string s)
    {
        var sb = new StringBuilder();
        int i = s.Length - 1;
        while (i >= 0)
        {
            while (i >= 0 && s[i] == ' ') i--;
            if (i < 0) break;
            int j = i; // last character of the word
            while (i >= 0 && s[i] != ' ') i--;
            if (sb.Length > 0) sb.Append(' ');
            sb.Append(s, i + 1, j - i);
        }
        return sb.ToString();
    }
}
