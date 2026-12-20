using System.Text;

public class Solution
{
    public string RemoveStars(string s)
    {
        var stack = new StringBuilder(s.Length);
        foreach (char ch in s)
        {
            if (ch == '*') stack.Length--; // the star removes the closest kept character on its left
            else stack.Append(ch);
        }
        return stack.ToString();
    }
}
