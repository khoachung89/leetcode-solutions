using System.Text;

public class StreamChecker
{
    private class Node
    {
        public readonly Node[] Next = new Node[26];
        public bool End; // a (reversed) word ends here
    }

    private readonly Node root = new();
    private readonly int longest;
    private readonly StringBuilder stream = new(); // every letter so far; only the last `longest` are read

    public StreamChecker(string[] words)
    {
        // Trie of the words written backwards: a query reads the stream from its newest letter.
        foreach (var w in words)
        {
            var node = root;
            for (int i = w.Length - 1; i >= 0; i--) node = node.Next[w[i] - 'a'] ??= new Node();
            node.End = true;
            longest = Math.Max(longest, w.Length);
        }
    }

    public bool Query(char letter)
    {
        stream.Append(letter);
        var node = root;
        int stop = Math.Max(0, stream.Length - longest);
        for (int i = stream.Length - 1; i >= stop; i--)
        {
            node = node.Next[stream[i] - 'a'];
            if (node == null) return false;
            if (node.End) return true;
        }
        return false;
    }
}
