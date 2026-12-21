public class Solution
{
    public int[] LongestCommonPrefix(string[] words, int k)
    {
        var children = new List<int[]> { new int[26] }; // trie node -> child per letter (0 = none)
        var count = new List<int> { 0 };                // how many words pass through each node
        var depthOf = new List<int> { 0 };
        int maxLen = 0;
        foreach (var w in words)
        {
            maxLen = Math.Max(maxLen, w.Length);
            int v = 0;
            foreach (char ch in w)
            {
                int c = ch - 'a';
                if (children[v][c] == 0)
                {
                    children[v][c] = children.Count;
                    children.Add(new int[26]);
                    count.Add(0);
                    depthOf.Add(depthOf[v] + 1);
                }
                v = children[v][c];
                count[v]++;
            }
        }
        // strong[L]: number of nodes at depth L shared by at least k words
        var strong = new int[maxLen + 1];
        for (int v = 1; v < children.Count; v++) if (count[v] >= k) strong[depthOf[v]]++;
        int best = 0;
        for (int L = maxLen; L > 0; L--)
        {
            if (strong[L] > 0) { best = L; break; }
        }
        var ans = new int[words.Length];
        for (int i = 0; i < words.Length; i++)
        {
            string w = words[i];
            if (best > w.Length) { ans[i] = best; continue; } // the deepest strong node is off this path
            int res = 0, v = 0;
            for (int L = 1; L <= w.Length; L++)
            {
                v = children[v][w[L - 1] - 'a'];
                // after removing w, this node loses one word
                int alive = strong[L] - (count[v] == k ? 1 : 0);
                if (alive <= 0) break; // deeper depths cannot be alive either
                res = L;
            }
            ans[i] = res;
        }
        return ans;
    }
}
