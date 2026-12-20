using System.Text;

public class Solution
{
    public string SmallestNumber(string pattern)
    {
        var sb = new StringBuilder();
        var stack = new Stack<char>();
        for (int i = 0; i <= pattern.Length; i++)
        {
            stack.Push((char)('1' + i));
            // an 'I' (or the end) closes a run of 'D's: flush it in reverse
            if (i == pattern.Length || pattern[i] == 'I')
            {
                while (stack.Count > 0) sb.Append(stack.Pop());
            }
        }
        return sb.ToString();
    }
}
