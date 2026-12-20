public class Solution
{
    public bool IsValid(string s)
    {
        var stack = new Stack<char>();
        foreach (char ch in s)
        {
            if (ch == '(' || ch == '[' || ch == '{')
            {
                stack.Push(ch);
                continue;
            }
            char open = ch == ')' ? '(' : ch == ']' ? '[' : '{'; // matching opener
            if (stack.Count == 0 || stack.Pop() != open) return false;
        }
        return stack.Count == 0; // every opener must be closed
    }
}
