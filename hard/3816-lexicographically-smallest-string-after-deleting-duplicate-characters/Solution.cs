public class Solution
{
    public string LexSmallestAfterDeletion(string s)
    {
        var remaining = new int[26];
        foreach (char ch in s) remaining[ch - 'a']++;
        var inStack = new int[26];
        var stack = new System.Text.StringBuilder();
        foreach (char ch in s)
        {
            int c = ch - 'a';
            remaining[c]--;
            while (stack.Length > 0)
            {
                int top = stack[stack.Length - 1] - 'a';
                if (top > c && inStack[top] - 1 + remaining[top] >= 1)
                {
                    stack.Length--;
                    inStack[top]--;
                }
                else break;
            }
            stack.Append(ch);
            inStack[c]++;
        }
        while (stack.Length > 0 && inStack[stack[stack.Length - 1] - 'a'] > 1)
        {
            inStack[stack[stack.Length - 1] - 'a']--;
            stack.Length--;
        }
        return stack.ToString();
    }
}
