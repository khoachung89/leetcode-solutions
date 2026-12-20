// Trie whose nodes keep the sum of all values below them; an insert adds the change in value.
public class MapSum
{
    private class TrieNode
    {
        public readonly Dictionary<char, TrieNode> Children = new();
        public int Total; // sum of the values of every key that passes through this node
    }

    private readonly TrieNode root = new();
    private readonly Dictionary<string, int> values = new(); // key -> its current value

    public MapSum() { }

    public void Insert(string key, int val)
    {
        int delta = val - values.GetValueOrDefault(key);
        values[key] = val;
        var node = root;
        foreach (var ch in key)
        {
            if (!node.Children.TryGetValue(ch, out var next))
            {
                next = new TrieNode();
                node.Children[ch] = next;
            }
            node = next;
            node.Total += delta;
        }
    }

    public int Sum(string prefix)
    {
        var node = root;
        foreach (var ch in prefix)
        {
            if (!node.Children.TryGetValue(ch, out node)) return 0;
        }
        return node.Total;
    }
}
