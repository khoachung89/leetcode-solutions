public class Solution
{
    public int LongestValidParentheses(string s)
    {
        // stack holds indices of unmatched '(' on top of the last unmatched ')' (start sentinel -1)
        var stack = new Stack<int>();
        stack.Push(-1);
        int best = 0;
        for (int i = 0; i < s.Length; i++)
        {
            if (s[i] == '(')
            {
                stack.Push(i);
            }
            else
            {
                stack.Pop();
                if (stack.Count == 0) stack.Push(i); // unmatched ')': new base for later runs
                else best = Math.Max(best, i - stack.Peek());
            }
        }
        return best;
    }
}
