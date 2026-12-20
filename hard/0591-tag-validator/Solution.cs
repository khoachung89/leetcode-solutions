public class Solution
{
    public bool IsValid(string code)
    {
        int n = code.Length;
        var stack = new Stack<string>(); // names of the open tags, innermost on top
        int i = 0;
        while (i < n)
        {
            // Everything must sit inside the single outer tag.
            if (i > 0 && stack.Count == 0) return false;
            if (code.AsSpan(i).StartsWith("<![CDATA[", StringComparison.Ordinal))
            {
                if (stack.Count == 0) return false;
                int j = code.IndexOf("]]>", i + 9, StringComparison.Ordinal);
                if (j < 0) return false;
                i = j + 3; // CDATA content is skipped as plain text
            }
            else if (i + 1 < n && code[i] == '<' && code[i + 1] == '/')
            {
                int j = code.IndexOf('>', i + 2);
                if (j < 0) return false;
                string name = code.Substring(i + 2, j - i - 2);
                if (stack.Count == 0 || stack.Peek() != name) return false;
                stack.Pop();
                i = j + 1;
            }
            else if (code[i] == '<')
            {
                int j = code.IndexOf('>', i + 1);
                if (j < 0) return false;
                string name = code.Substring(i + 1, j - i - 1);
                if (name.Length < 1 || name.Length > 9 || !name.All(c => c >= 'A' && c <= 'Z')) return false;
                stack.Push(name);
                i = j + 1;
            }
            else
            {
                if (stack.Count == 0) return false;
                i++;
            }
        }
        return n > 0 && stack.Count == 0;
    }
}
