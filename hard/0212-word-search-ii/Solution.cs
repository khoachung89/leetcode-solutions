public class Solution
{
    private class TrieNode
    {
        public readonly Dictionary<char, TrieNode> Children = new();
        public string? Word; // set on the node where a word ends
    }

    private char[][] board = Array.Empty<char[]>();
    private int rows, cols;
    private readonly List<string> found = new();

    public IList<string> FindWords(char[][] board, string[] words)
    {
        var root = new TrieNode();
        foreach (var w in words)
        {
            var node = root;
            foreach (char ch in w)
            {
                if (!node.Children.TryGetValue(ch, out var next))
                {
                    next = new TrieNode();
                    node.Children[ch] = next;
                }
                node = next;
            }
            node.Word = w;
        }

        this.board = board;
        rows = board.Length;
        cols = board[0].Length;
        found.Clear();
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                if (root.Children.ContainsKey(board[r][c])) Dfs(r, c, root);
        return new List<string>(found);
    }

    private static readonly int[] Dr = { -1, 1, 0, 0 };
    private static readonly int[] Dc = { 0, 0, -1, 1 };

    private void Dfs(int r, int c, TrieNode parent)
    {
        char ch = board[r][c];
        var node = parent.Children[ch];
        if (node.Word != null)
        {
            found.Add(node.Word);
            node.Word = null; // report each word once
        }
        board[r][c] = '#'; // mark the cell as used on this path
        for (int d = 0; d < 4; d++)
        {
            int nr = r + Dr[d], nc = c + Dc[d];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && node.Children.ContainsKey(board[nr][nc]))
                Dfs(nr, nc, node);
        }
        board[r][c] = ch;
        if (node.Children.Count == 0 && node.Word == null) parent.Children.Remove(ch); // prune
    }
}
