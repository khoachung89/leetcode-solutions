using System.Text;

public class Solution
{
    public string MakeFancyString(string s)
    {
        var sb = new StringBuilder(s.Length);
        foreach (char ch in s)
        {
            // skip a character that would make three equal in a row
            int k = sb.Length;
            if (k >= 2 && sb[k - 1] == ch && sb[k - 2] == ch) continue;
            sb.Append(ch);
        }
        return sb.ToString();
    }
}
