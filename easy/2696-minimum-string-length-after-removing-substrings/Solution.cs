public class Solution
{
    public int MinLength(string s)
    {
        var stack = new List<char>();
        foreach (char ch in s)
        {
            int n = stack.Count;
            if (n > 0 && ((stack[n - 1] == 'A' && ch == 'B') || (stack[n - 1] == 'C' && ch == 'D')))
                stack.RemoveAt(n - 1); // "AB" or "CD" disappears
            else
                stack.Add(ch);
        }
        return stack.Count;
    }
}
