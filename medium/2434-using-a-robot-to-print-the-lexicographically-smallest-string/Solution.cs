using System.Text;

public class Solution
{
    public string RobotWithString(string s)
    {
        int n = s.Length;
        // suffixMin[i] = smallest character in s[i:]; '{' (after 'z') for the empty suffix.
        var suffixMin = new char[n + 1];
        suffixMin[n] = '{';
        for (int i = n - 1; i >= 0; i--) suffixMin[i] = s[i] < suffixMin[i + 1] ? s[i] : suffixMin[i + 1];
        var stack = new char[n];
        int top = 0;
        var sb = new StringBuilder(n);
        for (int i = 0; i < n; i++)
        {
            stack[top++] = s[i];
            // Write the top while nothing still unread is smaller than it.
            while (top > 0 && stack[top - 1] <= suffixMin[i + 1]) sb.Append(stack[--top]);
        }
        return sb.ToString();
    }
}
