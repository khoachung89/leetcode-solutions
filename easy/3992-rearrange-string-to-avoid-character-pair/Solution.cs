using System.Text;

public class Solution
{
    public string RearrangeString(string s, char x, char y)
    {
        // Every y first, then the other letters, then every x.
        var ys = new StringBuilder();
        var middle = new StringBuilder();
        var xs = new StringBuilder();
        foreach (char c in s)
        {
            if (c == y) ys.Append(c);
            else if (c == x) xs.Append(c);
            else middle.Append(c);
        }
        return ys.Append(middle).Append(xs).ToString();
    }
}
