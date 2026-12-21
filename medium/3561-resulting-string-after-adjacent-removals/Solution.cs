using System.Text;

public class Solution
{
    public string ResultingString(string s)
    {
        var stack = new StringBuilder(); // used as a stack of characters
        foreach (char ch in s)
        {
            if (stack.Length > 0)
            {
                int diff = Math.Abs(stack[stack.Length - 1] - ch);
                if (diff == 1 || diff == 25) // neighbours on the circular alphabet
                {
                    stack.Length--;
                    continue;
                }
            }
            stack.Append(ch);
        }
        return stack.ToString();
    }
}
