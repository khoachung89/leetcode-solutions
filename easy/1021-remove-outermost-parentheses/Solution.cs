using System.Text;

public class Solution
{
    public string RemoveOuterParentheses(string s)
    {
        var sb = new StringBuilder();
        int depth = 0;
        foreach (char ch in s)
        {
            if (ch == '(')
            {
                if (depth > 0) sb.Append(ch); // not the opening bracket of a primitive
                depth++;
            }
            else
            {
                depth--;
                if (depth > 0) sb.Append(ch); // not the closing bracket of a primitive
            }
        }
        return sb.ToString();
    }
}
