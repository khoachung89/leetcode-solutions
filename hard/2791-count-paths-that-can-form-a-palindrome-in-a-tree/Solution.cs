public class Solution
{
    public long CountPalindromePaths(IList<int> parent, string s)
    {
        int n = parent.Count;
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        for (int v = 1; v < n; v++) children[parent[v]].Add(v);
        // mask[v] = parity of each letter on the path root -> v
        var mask = new int[n];
        var order = new List<int> { 0 };
        for (int i = 0; i < order.Count; i++)
        {
            // BFS: parents are handled before their children
            int u = order[i];
            foreach (int v in children[u])
            {
                mask[v] = mask[u] ^ (1 << (s[v] - 'a'));
                order.Add(v);
            }
        }
        var seen = new Dictionary<int, int>();
        long result = 0;
        foreach (int m in mask)
        {
            // Pair with earlier nodes whose mask differs in at most one bit.
            result += seen.GetValueOrDefault(m);
            for (int b = 0; b < 26; b++) result += seen.GetValueOrDefault(m ^ (1 << b));
            seen[m] = seen.GetValueOrDefault(m) + 1;
        }
        return result;
    }
}
