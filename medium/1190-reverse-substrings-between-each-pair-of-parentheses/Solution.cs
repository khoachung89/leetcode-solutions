using System.Text;

public class Solution
{
    public string ReverseParentheses(string s)
    {
        int n = s.Length;
        var pair = new int[n]; // index of the matching parenthesis
        var stack = new Stack<int>();
        for (int i = 0; i < n; i++)
        {
            if (s[i] == '(') stack.Push(i);
            else if (s[i] == ')')
            {
                int j = stack.Pop();
                pair[i] = j;
                pair[j] = i;
            }
        }
        var sb = new StringBuilder();
        for (int i = 0, step = 1; i < n; i += step)
        {
            if (s[i] == '(' || s[i] == ')')
            {
                i = pair[i]; // jump to the partner and turn around
                step = -step;
            }
            else sb.Append(s[i]);
        }
        return sb.ToString();
    }
}
