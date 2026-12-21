public class Solution
{
    public long CountPrefixSuffixPairs(string[] words)
    {
        // Trie keyed by (w[k], w[len - 1 - k]): walking a word's path visits exactly
        // the earlier words that are both its prefix and its suffix.
        var children = new List<Dictionary<int, int>> { new Dictionary<int, int>() };
        var ends = new List<int> { 0 }; // how many earlier words end at each node
        long total = 0;
        foreach (var w in words)
        {
            int node = 0, n = w.Length;
            for (int k = 0; k < n; k++)
            {
                int key = (w[k] - 'a') * 26 + (w[n - 1 - k] - 'a');
                if (!children[node].TryGetValue(key, out int nxt))
                {
                    nxt = children.Count;
                    children[node][key] = nxt;
                    children.Add(new Dictionary<int, int>());
                    ends.Add(0);
                }
                node = nxt;
                total += ends[node];
            }
            ends[node]++;
        }
        return total;
    }
}
