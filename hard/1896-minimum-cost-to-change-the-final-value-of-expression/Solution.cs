public class Solution
{
    // (Val, Cost): the value and the minimum cost to flip it
    public int MinOperationsToFlip(string expression)
    {
        var saved = new Stack<((int Val, int Cost)? Cur, char Op)>();
        (int Val, int Cost)? cur = null;
        char op = ' ';
        foreach (char ch in expression)
        {
            if (ch == '0' || ch == '1')
            {
                var operand = (ch - '0', 1);
                cur = cur is null ? operand : Combine(cur.Value, op, operand);
            }
            else if (ch == '&' || ch == '|')
            {
                op = ch;
            }
            else if (ch == '(')
            {
                saved.Push((cur, op));
                cur = null;
                op = ' ';
            }
            else // ')'
            {
                var operand = cur!.Value;
                (cur, op) = saved.Pop();
                cur = cur is null ? operand : Combine(cur.Value, op, operand);
            }
        }
        return cur!.Value.Cost;
    }

    private static (int Val, int Cost) Combine((int Val, int Cost) a, char op, (int Val, int Cost) b)
    {
        int m = Math.Min(a.Cost, b.Cost);
        if (op == '&')
        {
            if (a.Val == 1 && b.Val == 1) return (1, m);
            if (a.Val == 0 && b.Val == 0) return (0, m + 1);
            return (0, 1);
        }
        if (a.Val == 0 && b.Val == 0) return (0, m);
        if (a.Val == 1 && b.Val == 1) return (1, m + 1);
        return (1, 1);
    }
}
