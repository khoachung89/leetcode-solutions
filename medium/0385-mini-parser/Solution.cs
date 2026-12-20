// NestedInteger (tools/cs/Structures.cs, as on LeetCode): Add, SetInteger, IsInteger, GetInteger, GetList.
public class Solution
{
    public NestedInteger Deserialize(string s)
    {
        if (s[0] != '[') return new NestedInteger(int.Parse(s)); // a bare integer
        var stack = new Stack<NestedInteger>(); // the lists that are open right now, innermost on top
        NestedInteger result = null;
        int i = 0, n = s.Length;
        while (i < n)
        {
            char c = s[i];
            if (c == '[') stack.Push(new NestedInteger()); // an empty list
            else if (c == '-' || char.IsDigit(c))
            {
                int j = i + 1;
                while (j < n && char.IsDigit(s[j])) j++;
                stack.Peek().Add(new NestedInteger(int.Parse(s.AsSpan(i, j - i))));
                i = j;
                continue;
            }
            else if (c == ']')
            {
                var done = stack.Pop();
                if (stack.Count > 0) stack.Peek().Add(done); // a finished inner list joins its parent
                else result = done; // the outermost list is closed
            }
            i++; // ',' needs no action
        }
        return result;
    }
}
