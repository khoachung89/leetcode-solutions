using System.Text;

public class Solution
{
    public IList<string> StringSequence(string target)
    {
        var res = new List<string>();
        var cur = new StringBuilder();
        foreach (char ch in target)
        {
            // Key 1 appends 'a'; key 2 then rolls the last letter forward until it matches.
            cur.Append('a');
            for (char c = 'a'; ; c++)
            {
                cur[cur.Length - 1] = c;
                res.Add(cur.ToString());
                if (c == ch) break;
            }
        }
        return res;
    }
}
