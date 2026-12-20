public class Solution
{
    public int MinOperations(string[] logs)
    {
        int depth = 0; // how far below the main folder we are
        foreach (string op in logs)
        {
            if (op == "../") depth = Math.Max(0, depth - 1);
            else if (op != "./") depth++;
        }
        return depth;
    }
}
