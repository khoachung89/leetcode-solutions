public class Solution
{
    public string OddString(string[] words)
    {
        static string Key(string w)
        {
            var d = new int[w.Length - 1];
            for (int i = 0; i + 1 < w.Length; i++) d[i] = w[i + 1] - w[i];
            return string.Join(",", d);
        }

        var groups = new Dictionary<string, List<string>>(); // difference array -> words that have it
        foreach (var w in words)
        {
            var k = Key(w);
            if (!groups.TryGetValue(k, out var list)) groups[k] = list = new List<string>();
            list.Add(w);
        }
        foreach (var ws in groups.Values)
            if (ws.Count == 1) return ws[0];
        return "";
    }
}
