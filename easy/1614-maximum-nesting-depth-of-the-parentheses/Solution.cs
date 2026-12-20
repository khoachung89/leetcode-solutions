public class Solution
{
    public int MaxDepth(string s)
    {
        int depth = 0, best = 0; // depth = number of currently open '('
        foreach (char ch in s)
        {
            if (ch == '(')
            {
                depth++;
                best = Math.Max(best, depth);
            }
            else if (ch == ')')
            {
                depth--;
            }
        }
        return best;
    }
}
