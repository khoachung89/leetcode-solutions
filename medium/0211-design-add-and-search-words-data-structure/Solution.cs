public class WordDictionary
{
    private class Node
    {
        public readonly Node[] Children = new Node[26]; // one slot per lowercase letter
        public bool IsWord; // a word ends exactly here
    }

    private readonly Node root = new();

    public WordDictionary() { }

    public void AddWord(string word)
    {
        var node = root;
        foreach (char ch in word) node = node.Children[ch - 'a'] ??= new Node();
        node.IsWord = true;
    }

    public bool Search(string word) => Dfs(root, word, 0);

    // Depth-first search: a letter follows one edge, '.' tries every child.
    private static bool Dfs(Node node, string word, int i)
    {
        if (i == word.Length) return node.IsWord;
        char ch = word[i];
        if (ch == '.')
        {
            foreach (var child in node.Children)
                if (child != null && Dfs(child, word, i + 1)) return true;
            return false;
        }
        var next = node.Children[ch - 'a'];
        return next != null && Dfs(next, word, i + 1);
    }
}
