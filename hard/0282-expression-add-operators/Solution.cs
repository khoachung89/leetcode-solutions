public class Solution
{
    public IList<string> AddOperators(string num, int target)
    {
        var result = new List<string>();
        Backtrack(num, target, 0, "", 0, 0, result);
        return result;
    }

    // value: value of expr so far; last: the last term added (signed), kept so
    // that a '*' can undo it and multiply it instead. long because operands reach 10 digits.
    private static void Backtrack(string num, long target, int i, string expr, long value, long last, List<string> result)
    {
        if (i == num.Length)
        {
            if (value == target) result.Add(expr);
            return;
        }
        for (int j = i; j < num.Length; j++)
        {
            if (j > i && num[i] == '0') break; // a multi-digit operand may not start with 0
            string text = num.Substring(i, j - i + 1);
            long cur = long.Parse(text);
            if (i == 0)
            {
                Backtrack(num, target, j + 1, text, cur, cur, result);
            }
            else
            {
                Backtrack(num, target, j + 1, expr + "+" + text, value + cur, cur, result);
                Backtrack(num, target, j + 1, expr + "-" + text, value - cur, -cur, result);
                Backtrack(num, target, j + 1, expr + "*" + text, value - last + last * cur, last * cur, result);
            }
        }
    }
}
