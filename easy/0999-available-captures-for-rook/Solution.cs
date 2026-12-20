public class Solution
{
    public int NumRookCaptures(char[][] board)
    {
        int n = board.Length, rr = 0, rc = 0;
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++)
                if (board[r][c] == 'R') { rr = r; rc = c; }
        int captures = 0;
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        for (int d = 0; d < 4; d++)
        {
            int r = rr + dr[d], c = rc + dc[d];
            // Slide until the edge or the first piece; only a pawn there counts.
            while (r >= 0 && r < n && c >= 0 && c < n)
            {
                if (board[r][c] != '.')
                {
                    if (board[r][c] == 'p') captures++;
                    break;
                }
                r += dr[d];
                c += dc[d];
            }
        }
        return captures;
    }
}
