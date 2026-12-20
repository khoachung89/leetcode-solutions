public class Solution
{
    public bool ParseBoolExpr(string expression)
    {
        var stack = new Stack<char>();
        foreach (char ch in expression)
        {
            if (ch == ',') continue;
            if (ch != ')')
            {
                stack.Push(ch); // operator, '(' or a value 't' / 'f'
                continue;
            }
            // close a group: collect its values back to '('
            bool hasTrue = false, hasFalse = false;
            while (stack.Peek() != '(')
            {
                if (stack.Pop() == 't') hasTrue = true;
                else hasFalse = true;
            }
            stack.Pop(); // the '('
            char op = stack.Pop();
            bool value;
            if (op == '!') value = hasFalse; // the single operand was 'f'
            else if (op == '&') value = !hasFalse;
            else value = hasTrue; // '|'
            stack.Push(value ? 't' : 'f');
        }
        return stack.Peek() == 't';
    }
}
