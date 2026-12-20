public class Solution
{
    public int[] SumPrefixScores(string[] words)
    {
        // Flat trie: next[node * 26 + letter] = child (0 = none), count[node] = words passing through node.
        int total = 1;
        foreach (var w in words) total += w.Length;
        var next = new int[total * 26];
        var count = new int[total];
        int size = 1;
        foreach (var w in words)
        {
            int node = 0;
            foreach (char ch in w)
            {
                int k = node * 26 + (ch - 'a');
                if (next[k] == 0) next[k] = size++;
                node = next[k];
                count[node]++;
            }
        }
        var result = new int[words.Length];
        for (int j = 0; j < words.Length; j++)
        {
            int node = 0, sum = 0;
            foreach (char ch in words[j])
            {
                node = next[node * 26 + (ch - 'a')];
                sum += count[node]; // words that share this prefix of the word
            }
            result[j] = sum;
        }
        return result;
    }
}
