public class Solution
{
    public string ThousandSeparator(int n)
    {
        string s = n.ToString();
        var parts = new List<string>();
        // Walk from the right end, cutting off three digits at a time.
        int end = s.Length;
        while (end > 3)
        {
            parts.Add(s.Substring(end - 3, 3));
            end -= 3;
        }
        parts.Add(s.Substring(0, end));
        parts.Reverse();
        return string.Join(".", parts);
    }
}
