using System.Text;

public class Solution
{
    public string AlphabetBoardPath(string target)
    {
        var moves = new StringBuilder();
        int r = 0, c = 0;
        foreach (char ch in target)
        {
            int nr = (ch - 'a') / 5, nc = (ch - 'a') % 5;
            // Up and left first, down and right after: this never steps off the short last row,
            // whether we are heading to 'z' (left, then down) or leaving it (up, then right).
            if (nr < r) moves.Append('U', r - nr);
            if (nc < c) moves.Append('L', c - nc);
            if (nr > r) moves.Append('D', nr - r);
            if (nc > c) moves.Append('R', nc - c);
            moves.Append('!');
            r = nr;
            c = nc;
        }
        return moves.ToString();
    }
}
