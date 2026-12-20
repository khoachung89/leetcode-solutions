public class Solution
{
    public bool IsValid(string s)
    {
        // A char array used as a stack; top is buf[top - 1].
        var buf = new char[s.Length];
        int top = 0;
        foreach (var ch in s)
        {
            if (ch == 'c')
            {
                // A 'c' must close an "ab" that is still open on top of the stack.
                if (top < 2 || buf[top - 1] != 'b' || buf[top - 2] != 'a') return false;
                top -= 2;
            }
            else
            {
                buf[top++] = ch;
            }
        }
        return top == 0;
    }
}
