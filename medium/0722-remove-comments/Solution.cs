using System.Text;

public class Solution
{
    public IList<string> RemoveComments(string[] source)
    {
        var result = new List<string>();
        bool inBlock = false;
        var current = new StringBuilder(); // the output line being built (it can span source lines)
        foreach (var line in source)
        {
            int i = 0, n = line.Length;
            while (i < n)
            {
                bool two = i + 1 < n;
                if (inBlock)
                {
                    if (two && line[i] == '*' && line[i + 1] == '/') { inBlock = false; i += 2; }
                    else i++;
                }
                else if (two && line[i] == '/' && line[i + 1] == '*') { inBlock = true; i += 2; }
                else if (two && line[i] == '/' && line[i + 1] == '/') break; // rest of the line is a comment
                else { current.Append(line[i]); i++; }
            }
            if (!inBlock && current.Length > 0)
            {
                result.Add(current.ToString());
                current.Clear();
            }
        }
        return result;
    }
}
