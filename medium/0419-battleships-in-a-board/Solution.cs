public class Solution
{
    public int CountBattleships(char[][] board)
    {
        int count = 0;
        for (int r = 0; r < board.Length; r++)
            for (int c = 0; c < board[r].Length; c++)
                // Count only the top-left cell of each ship.
                if (board[r][c] == 'X'
                    && (r == 0 || board[r - 1][c] != 'X')
                    && (c == 0 || board[r][c - 1] != 'X'))
                    count++;
        return count;
    }
}
