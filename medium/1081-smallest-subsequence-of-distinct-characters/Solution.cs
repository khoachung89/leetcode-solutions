using System.Text;

public class Solution
{
    public string SmallestSubsequence(string s)
    {
        var last = new int[26]; // last index of each letter
        for (int i = 0; i < s.Length; i++) last[s[i] - 'a'] = i;
        var inStack = new bool[26];
        var stack = new StringBuilder();
        for (int i = 0; i < s.Length; i++)
        {
            char ch = s[i];
            if (inStack[ch - 'a']) continue;
            // Pop a larger letter if it appears again later: we can take it then.
            while (stack.Length > 0 && stack[stack.Length - 1] > ch && last[stack[stack.Length - 1] - 'a'] > i)
            {
                inStack[stack[stack.Length - 1] - 'a'] = false;
                stack.Length--;
            }
            stack.Append(ch);
            inStack[ch - 'a'] = true;
        }
        return stack.ToString();
    }
}
