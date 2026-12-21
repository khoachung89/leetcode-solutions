public class Solution
{
    public IList<string> PartitionString(string s)
    {
        // trie of the segments taken so far; a segment is new exactly when it needs a new trie node
        var trie = new List<int[]> { NewNode() };
        int node = 0, start = 0;
        var output = new List<string>();
        for (int i = 0; i < s.Length; i++)
        {
            int c = s[i] - 'a';
            if (trie[node][c] != 0)
            {
                node = trie[node][c];
            }
            else
            {
                trie[node][c] = trie.Count;
                trie.Add(NewNode());
                output.Add(s.Substring(start, i + 1 - start));
                start = i + 1;
                node = 0;
            }
        }
        return output;
    }

    private static int[] NewNode() => new int[26];
}
