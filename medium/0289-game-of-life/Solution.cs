public class Solution
{
    public void GameOfLife(int[][] board)
    {
        // Bit 0 = current state, bit 1 = next state. Reading `cell & 1` always gives
        // the old state, so the first pass can write next states without a copy.
        int m = board.Length, n = board[0].Length;
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++)
            {
                int live = 0;
                for (int r = Math.Max(0, i - 1); r < Math.Min(m, i + 2); r++)
                {
                    for (int c = Math.Max(0, j - 1); c < Math.Min(n, j + 2); c++)
                    {
                        if (r != i || c != j) live += board[r][c] & 1;
                    }
                }
                if (live == 3 || (live == 2 && (board[i][j] & 1) == 1)) board[i][j] |= 2;
            }
        }
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++) board[i][j] >>= 1;
        }
    }
}
