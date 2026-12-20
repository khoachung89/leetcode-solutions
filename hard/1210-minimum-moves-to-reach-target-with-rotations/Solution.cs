public class Solution
{
    public int MinimumMoves(int[][] grid)
    {
        int n = grid.Length;
        // A state is the tail cell (r, c) and the orientation:
        // 0 = horizontal (head at (r, c + 1)), 1 = vertical (head at (r + 1, c)).
        var seen = new bool[n, n, 2];
        var queue = new Queue<(int r, int c, int o)>();
        queue.Enqueue((0, 0, 0));
        seen[0, 0, 0] = true;
        var cand = new List<(int r, int c, int o)>(3);
        for (int moves = 0; queue.Count > 0; moves++)
        {
            for (int size = queue.Count; size > 0; size--)
            {
                var (r, c, o) = queue.Dequeue();
                if (r == n - 1 && c == n - 2 && o == 0) return moves;
                cand.Clear();
                if (o == 0)
                {
                    if (c + 2 < n && grid[r][c + 2] == 0) cand.Add((r, c + 1, 0)); // slide right
                    if (r + 1 < n && grid[r + 1][c] == 0 && grid[r + 1][c + 1] == 0)
                    {
                        cand.Add((r + 1, c, 0)); // slide down
                        cand.Add((r, c, 1)); // rotate clockwise
                    }
                }
                else
                {
                    if (r + 2 < n && grid[r + 2][c] == 0) cand.Add((r + 1, c, 1)); // slide down
                    if (c + 1 < n && grid[r][c + 1] == 0 && grid[r + 1][c + 1] == 0)
                    {
                        cand.Add((r, c + 1, 1)); // slide right
                        cand.Add((r, c, 0)); // rotate counterclockwise
                    }
                }
                foreach (var s in cand)
                {
                    if (!seen[s.r, s.c, s.o])
                    {
                        seen[s.r, s.c, s.o] = true;
                        queue.Enqueue(s);
                    }
                }
            }
        }
        return -1;
    }
}
