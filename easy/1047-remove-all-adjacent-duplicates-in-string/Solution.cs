using System.Text;

public class Solution
{
    public string RemoveDuplicates(string s)
    {
        var stack = new StringBuilder(); // used as a stack of characters
        foreach (char c in s)
        {
            if (stack.Length > 0 && stack[stack.Length - 1] == c)
            {
                stack.Length--; // c cancels the character just before it
            }
            else
            {
                stack.Append(c);
            }
        }
        return stack.ToString();
    }
}
