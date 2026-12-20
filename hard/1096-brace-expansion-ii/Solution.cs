public class Solution
{
    private string s = "";
    private int pos;

    public IList<string> BraceExpansionII(string expression)
    {
        s = expression;
        pos = 0;
        var words = ParseUnion().ToList();
        words.Sort(string.CompareOrdinal);
        return words;
    }

    // union := concat (',' concat)*
    private HashSet<string> ParseUnion()
    {
        var result = new HashSet<string>();
        while (true)
        {
            result.UnionWith(ParseConcat());
            if (pos < s.Length && s[pos] == ',') pos++;
            else return result;
        }
    }

    // concat := (letter | '{' union '}')+, a product of the parts
    private HashSet<string> ParseConcat()
    {
        var result = new HashSet<string> { "" };
        while (pos < s.Length && s[pos] != ',' && s[pos] != '}')
        {
            HashSet<string> part;
            if (s[pos] == '{')
            {
                pos++;
                part = ParseUnion();
                pos++; // skip the matching '}'
            }
            else
            {
                part = new HashSet<string> { s[pos].ToString() };
                pos++;
            }
            var next = new HashSet<string>();
            foreach (var a in result)
                foreach (var b in part) next.Add(a + b);
            result = next;
        }
        return result;
    }
}
