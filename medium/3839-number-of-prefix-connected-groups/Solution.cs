public class Solution
{
    public int PrefixConnected(string[] words, int k)
    {
        var count = new Dictionary<string, int>();
        foreach (var w in words)
        {
            if (w.Length < k) continue;
            var p = w.Substring(0, k);
            count[p] = count.GetValueOrDefault(p) + 1;
        }
        return count.Values.Count(c => c >= 2);
    }
}
