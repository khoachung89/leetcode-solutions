using System.Text;

public class Solution
{
    public string DecodeString(string s)
    {
        var stack = new Stack<(StringBuilder prev, int k)>(); // text before '[', repeat count
        var cur = new StringBuilder();
        int num = 0;
        foreach (char ch in s)
        {
            if (char.IsDigit(ch))
            {
                num = num * 10 + (ch - '0');
            }
            else if (ch == '[')
            {
                stack.Push((cur, num));
                cur = new StringBuilder();
                num = 0;
            }
            else if (ch == ']')
            {
                var (prev, k) = stack.Pop();
                string inner = cur.ToString();
                for (int i = 0; i < k; i++) prev.Append(inner);
                cur = prev;
            }
            else
            {
                cur.Append(ch);
            }
        }
        return cur.ToString();
    }
}
