public class Solution
{
    public string[] ReorderLogFiles(string[] logs)
    {
        var letters = new List<(string Content, string Ident, string Log)>();
        var digits = new List<string>();
        foreach (var log in logs)
        {
            int sp = log.IndexOf(' ');
            string ident = log.Substring(0, sp);
            string rest = log.Substring(sp + 1);
            if (char.IsDigit(rest[0])) digits.Add(log); // digit-logs keep their original order
            else letters.Add((rest, ident, log));
        }
        // by content, then by identifier, in ordinal (code-unit) order
        letters.Sort((x, y) =>
        {
            int c = string.CompareOrdinal(x.Content, y.Content);
            return c != 0 ? c : string.CompareOrdinal(x.Ident, y.Ident);
        });
        return letters.Select(t => t.Log).Concat(digits).ToArray();
    }
}
