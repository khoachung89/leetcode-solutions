public class Solution
{
    public int SnakesAndLadders(int[][] board)
    {
        int n = board.Length, target = n * n;
        int Cell(int sq) // square number (1-based) -> board value
        {
            int r = (sq - 1) / n, c = (sq - 1) % n;
            int row = n - 1 - r; // rows are counted from the bottom
            int col = r % 2 == 0 ? c : n - 1 - c; // every other row runs right to left
            return board[row][col];
        }
        var moves = new int[target + 1];
        Array.Fill(moves, -1);
        moves[1] = 0;
        var queue = new Queue<int>();
        queue.Enqueue(1);
        while (queue.Count > 0)
        {
            int sq = queue.Dequeue();
            if (sq == target) return moves[sq];
            for (int nxt = sq + 1; nxt <= Math.Min(sq + 6, target); nxt++)
            {
                int dest = Cell(nxt);
                int destSq = dest != -1 ? dest : nxt; // one snake or ladder, never chained
                if (moves[destSq] == -1)
                {
                    moves[destSq] = moves[sq] + 1;
                    queue.Enqueue(destSq);
                }
            }
        }
        return -1;
    }
}
