public class Solution
{
    private class TrieNode
    {
        public TrieNode[] Next = new TrieNode[26];
        public bool IsEnd; // a root word finishes here
    }

    public string ReplaceWords(IList<string> dictionary, string sentence)
    {
        var trie = new TrieNode();
        foreach (var root in dictionary)
        {
            var node = trie;
            foreach (char ch in root)
                node = node.Next[ch - 'a'] ??= new TrieNode();
            node.IsEnd = true;
        }

        var words = sentence.Split(' ');
        for (int w = 0; w < words.Length; w++)
        {
            var word = words[w];
            TrieNode node = trie;
            for (int i = 0; i < word.Length; i++)
            {
                node = node.Next[word[i] - 'a'];
                if (node == null) break; // no root is a prefix of this word
                if (node.IsEnd)
                {
                    words[w] = word.Substring(0, i + 1); // first root met is the shortest
                    break;
                }
            }
        }
        return string.Join(" ", words);
    }
}
