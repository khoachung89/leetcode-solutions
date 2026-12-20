public class Solution
{
    private char[][] board;
    private string word;
    private int rows, cols;

    public bool Exist(char[][] board, string word)
    {
        this.board = board;
        rows = board.Length;
        cols = board[0].Length;
        // quick reject: the board must hold enough of every letter
        var have = new int[128];
        foreach (var row in board)
            foreach (char ch in row) have[ch]++;
        var need = new int[128];
        foreach (char ch in word) need[ch]++;
        for (int ch = 0; ch < 128; ch++)
            if (have[ch] < need[ch]) return false;
        // start from the rarer end so the search branches less
        if (have[word[0]] > have[word[word.Length - 1]])
        {
            var chars = word.ToCharArray();
            Array.Reverse(chars);
            word = new string(chars);
        }
        this.word = word;

        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                if (Dfs(r, c, 0)) return true;
        return false;
    }

    private bool Dfs(int r, int c, int i)
    {
        if (i == word.Length) return true;
        if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] != word[i]) return false;
        board[r][c] = '#'; // mark as used on the current path
        bool found = Dfs(r + 1, c, i + 1) || Dfs(r - 1, c, i + 1) || Dfs(r, c + 1, i + 1) || Dfs(r, c - 1, i + 1);
        board[r][c] = word[i]; // restore
        return found;
    }
}
