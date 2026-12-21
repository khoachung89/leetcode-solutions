public class Solution
{
    public int[] StringIndices(string[] wordsContainer, string[] wordsQuery)
    {
        // trie over reversed words; best[node] = index of the shortest (then earliest) word through it
        var children = new List<int[]> { new int[26] };
        var best = new List<int> { 0 };
        for (int i = 0; i < wordsContainer.Length; i++)
        {
            string w = wordsContainer[i];
            int node = 0;
            if (w.Length < wordsContainer[best[0]].Length) best[0] = i;
            for (int j = w.Length - 1; j >= 0; j--)
            {
                int c = w[j] - 'a';
                int nxt = children[node][c];
                if (nxt == 0)
                {
                    nxt = children.Count;
                    children[node][c] = nxt;
                    children.Add(new int[26]);
                    best.Add(i);
                }
                else if (w.Length < wordsContainer[best[nxt]].Length)
                {
                    best[nxt] = i; // strict: an earlier index wins a tie
                }
                node = nxt;
            }
        }
        var ans = new int[wordsQuery.Length];
        for (int q = 0; q < wordsQuery.Length; q++)
        {
            string s = wordsQuery[q];
            int node = 0;
            for (int j = s.Length - 1; j >= 0; j--)
            {
                int nxt = children[node][s[j] - 'a'];
                if (nxt == 0) break;
                node = nxt;
            }
            ans[q] = best[node];
        }
        return ans;
    }
}
