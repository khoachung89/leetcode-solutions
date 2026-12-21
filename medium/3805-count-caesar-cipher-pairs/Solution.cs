public class Solution
{
    public long CountPairs(string[] words)
    {
        var groups = new Dictionary<string, long>();
        long pairs = 0;
        foreach (string w in words)
        {
            var key = new char[w.Length];
            for (int i = 0; i < w.Length; i++)
                key[i] = (char)('a' + (w[i] - w[0] + 26) % 26);
            string k = new string(key);
            groups.TryGetValue(k, out long seen);
            pairs += seen;
            groups[k] = seen + 1;
        }
        return pairs;
    }
}
