public class Trie
{
    private class Node
    {
        public readonly Node[] Children = new Node[26]; // one slot per lowercase letter
        public bool IsWord; // a word ends exactly here
    }

    private readonly Node root = new();

    public Trie() { }

    public void Insert(string word)
    {
        var node = root;
        foreach (char ch in word)
        {
            int i = ch - 'a';
            node = node.Children[i] ??= new Node();
        }
        node.IsWord = true;
    }

    // Node reached by following s from the root, or null if the path breaks.
    private Node Walk(string s)
    {
        var node = root;
        foreach (char ch in s)
        {
            node = node.Children[ch - 'a'];
            if (node == null) return null;
        }
        return node;
    }

    public bool Search(string word)
    {
        var node = Walk(word);
        return node != null && node.IsWord;
    }

    public bool StartsWith(string prefix) => Walk(prefix) != null;
}
