public class Solution
{
    public bool CheckMove(char[][] board, int rMove, int cMove, char color)
    {
        const int n = 8;
        for (int dr = -1; dr <= 1; dr++)
        {
            for (int dc = -1; dc <= 1; dc++)
            {
                if (dr == 0 && dc == 0) continue;
                int r = rMove + dr, c = cMove + dc, steps = 1;
                // walk over opposite-colored cells
                while (r >= 0 && r < n && c >= 0 && c < n && board[r][c] != '.' && board[r][c] != color)
                {
                    r += dr;
                    c += dc;
                    steps++;
                }
                // need at least one opposite cell, closed by our own color
                if (steps >= 2 && r >= 0 && r < n && c >= 0 && c < n && board[r][c] == color) return true;
            }
        }
        return false;
    }
}
