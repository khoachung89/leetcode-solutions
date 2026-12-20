public class Solution
{
    public bool PlaceWordInCrossword(char[][] board, string word)
    {
        int rows = board.Length, cols = board[0].Length;
        var lines = new List<string>();
        foreach (var row in board) lines.Add(new string(row));
        for (int c = 0; c < cols; c++)
        {
            var col = new char[rows];
            for (int r = 0; r < rows; r++) col[r] = board[r][c];
            lines.Add(new string(col));
        }
        var revArr = word.ToCharArray();
        Array.Reverse(revArr);
        string rev = new string(revArr);
        foreach (var line in lines)
        {
            // split each row / column into maximal runs between '#' cells
            foreach (var seg in line.Split('#'))
            {
                if (seg.Length == word.Length && (Fits(seg, word) || Fits(seg, rev))) return true;
            }
        }
        return false;
    }

    private static bool Fits(string seg, string w)
    {
        for (int i = 0; i < seg.Length; i++)
        {
            if (seg[i] != ' ' && seg[i] != w[i]) return false;
        }
        return true;
    }
}
