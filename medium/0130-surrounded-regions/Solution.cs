public class Solution
{
    public void Solve(char[][] board)
    {
        int m = board.Length, n = board[0].Length;
        // 1. Every 'O' on the border, and every 'O' connected to it, can escape: mark it '#'.
        var stack = new Stack<(int r, int c)>();
        for (int r = 0; r < m; r++) { stack.Push((r, 0)); stack.Push((r, n - 1)); }
        for (int c = 0; c < n; c++) { stack.Push((0, c)); stack.Push((m - 1, c)); }
        while (stack.Count > 0)
        {
            var (r, c) = stack.Pop();
            if (r < 0 || r >= m || c < 0 || c >= n || board[r][c] != 'O') continue;
            board[r][c] = '#';
            stack.Push((r + 1, c));
            stack.Push((r - 1, c));
            stack.Push((r, c + 1));
            stack.Push((r, c - 1));
        }
        // 2. Remaining 'O's are enclosed: capture them. Restore the escaped ones.
        for (int r = 0; r < m; r++)
        {
            for (int c = 0; c < n; c++)
            {
                if (board[r][c] == 'O') board[r][c] = 'X';
                else if (board[r][c] == '#') board[r][c] = 'O';
            }
        }
    }
}
