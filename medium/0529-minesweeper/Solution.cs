public class Solution
{
    public char[][] UpdateBoard(char[][] board, int[] click)
    {
        int r = click[0], c = click[1];
        if (board[r][c] == 'M')
        {
            board[r][c] = 'X'; // stepped on a mine
            return board;
        }
        int m = board.Length, n = board[0].Length;
        board[r][c] = 'B'; // mark as revealed so it is never queued twice
        var queue = new Queue<(int, int)>();
        queue.Enqueue((r, c));
        var nbrs = new List<(int, int)>(8);
        while (queue.Count > 0)
        {
            var (i, j) = queue.Dequeue();
            nbrs.Clear();
            for (int di = -1; di <= 1; di++)
                for (int dj = -1; dj <= 1; dj++)
                {
                    int x = i + di, y = j + dj;
                    if ((di != 0 || dj != 0) && x >= 0 && x < m && y >= 0 && y < n) nbrs.Add((x, y));
                }
            int mines = 0;
            foreach (var (x, y) in nbrs) if (board[x][y] == 'M') mines++;
            if (mines > 0)
            {
                board[i][j] = (char)('0' + mines); // a number stops the spread
                continue;
            }
            foreach (var (x, y) in nbrs) // blank square: reveal every hidden neighbour
            {
                if (board[x][y] == 'E')
                {
                    board[x][y] = 'B';
                    queue.Enqueue((x, y));
                }
            }
        }
        return board;
    }
}
