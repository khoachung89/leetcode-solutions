using System.Text;

public class Solution
{
    public IList<string> ValidStrings(int n)
    {
        var output = new List<string>();
        var buf = new StringBuilder();
        Build(0, n, buf, output);
        return output;
    }

    private static void Build(int i, int n, StringBuilder buf, List<string> output)
    {
        if (i == n)
        {
            output.Add(buf.ToString());
            return;
        }
        // a '0' is allowed only when the previous character is not '0'
        if (i == 0 || buf[i - 1] == '1')
        {
            buf.Append('0');
            Build(i + 1, n, buf, output);
            buf.Length--;
        }
        buf.Append('1'); // a '1' is always allowed
        Build(i + 1, n, buf, output);
        buf.Length--;
    }
}
