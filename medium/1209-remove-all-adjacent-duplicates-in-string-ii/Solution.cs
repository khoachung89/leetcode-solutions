using System.Text;

public class Solution
{
    public string RemoveDuplicates(string s, int k)
    {
        var chars = new List<char>(); // stack of run characters
        var counts = new List<int>(); // matching run lengths
        foreach (char ch in s)
        {
            int top = chars.Count - 1;
            if (top >= 0 && chars[top] == ch)
            {
                if (++counts[top] == k)
                {
                    chars.RemoveAt(top);
                    counts.RemoveAt(top);
                }
            }
            else
            {
                chars.Add(ch);
                counts.Add(1);
            }
        }
        var sb = new StringBuilder();
        for (int i = 0; i < chars.Count; i++) sb.Append(chars[i], counts[i]);
        return sb.ToString();
    }
}
