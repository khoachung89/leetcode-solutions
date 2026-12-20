using System.Text;

public class Solution
{
    public IList<string> RemoveInvalidParentheses(string s)
    {
        // How many "(" and ")" must go: unmatched ")" while scanning, leftover "(" at the end.
        int open = 0, removeRight = 0;
        foreach (char ch in s)
        {
            if (ch == '(') open++;
            else if (ch == ')')
            {
                if (open > 0) open--;
                else removeRight++;
            }
        }
        var result = new HashSet<string>();
        Dfs(s, 0, 0, open, removeRight, new StringBuilder(), result);
        return result.ToList();
    }

    private static void Dfs(string s, int i, int balance, int rmLeft, int rmRight, StringBuilder path, HashSet<string> result)
    {
        if (i == s.Length)
        {
            if (balance == 0 && rmLeft == 0 && rmRight == 0) result.Add(path.ToString());
            return;
        }
        char ch = s[i];
        // Option 1: drop this bracket if we still owe a removal of its kind.
        if (ch == '(' && rmLeft > 0) Dfs(s, i + 1, balance, rmLeft - 1, rmRight, path, result);
        if (ch == ')' && rmRight > 0) Dfs(s, i + 1, balance, rmLeft, rmRight - 1, path, result);
        // Option 2: keep it (a ")" may only close an open "(").
        if (ch == ')' && balance == 0) return;
        path.Append(ch);
        int delta = ch == '(' ? 1 : ch == ')' ? -1 : 0;
        Dfs(s, i + 1, balance + delta, rmLeft, rmRight, path, result);
        path.Length--;
    }
}
