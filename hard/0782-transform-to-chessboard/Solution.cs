public class Solution
{
    public int MovesToChessboard(int[][] board)
    {
        int n = board.Length;
        // Swaps never change which rows equal each other (or are complements), so a
        // solvable board has every cell equal to board[0][0] ^ board[i][0] ^ board[0][j].
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if ((board[0][0] ^ board[i][0] ^ board[0][j] ^ board[i][j]) != 0) return -1;
        int rowOnes = 0, colOnes = 0, colMiss = 0, rowMiss = 0;
        for (int i = 0; i < n; i++)
        {
            rowOnes += board[0][i];
            colOnes += board[i][0];
            // Count positions that differ from the pattern 1010...; each swap fixes two.
            if (board[0][i] == i % 2) colMiss++;
            if (board[i][0] == i % 2) rowMiss++;
        }
        int lo = n / 2, hi = (n + 1) / 2;
        if (rowOnes < lo || rowOnes > hi || colOnes < lo || colOnes > hi) return -1;
        if (n % 2 == 1)
        {
            // Only one of the two patterns is reachable: the one with an even mismatch.
            if (colMiss % 2 == 1) colMiss = n - colMiss;
            if (rowMiss % 2 == 1) rowMiss = n - rowMiss;
        }
        else
        {
            colMiss = Math.Min(colMiss, n - colMiss);
            rowMiss = Math.Min(rowMiss, n - rowMiss);
        }
        return (colMiss + rowMiss) / 2;
    }
}
