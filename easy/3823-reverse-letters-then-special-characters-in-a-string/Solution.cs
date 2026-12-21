using System.Text;

public class Solution
{
    public string ReverseByType(string s)
    {
        var letters = new Stack<char>();
        var others = new Stack<char>();
        foreach (char c in s)
        {
            if (c >= 'a' && c <= 'z') letters.Push(c);
            else others.Push(c);
        }
        var sb = new StringBuilder(s.Length);
        foreach (char c in s) sb.Append(c >= 'a' && c <= 'z' ? letters.Pop() : others.Pop());
        return sb.ToString();
    }
}
