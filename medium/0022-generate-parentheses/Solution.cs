using System.Text;

public class Solution
{
    public IList<string> GenerateParenthesis(int n)
    {
        var result = new List<string>();
        Backtrack(n, 0, 0, new StringBuilder(), result);
        return result;
    }

    private static void Backtrack(int n, int opened, int closed, StringBuilder path, List<string> result)
    {
        if (path.Length == 2 * n)
        {
            result.Add(path.ToString());
            return;
        }
        if (opened < n) // still have "(" to place
        {
            path.Append('(');
            Backtrack(n, opened + 1, closed, path, result);
            path.Length--;
        }
        if (closed < opened) // a ")" must match an earlier "("
        {
            path.Append(')');
            Backtrack(n, opened, closed + 1, path, result);
            path.Length--;
        }
    }
}
