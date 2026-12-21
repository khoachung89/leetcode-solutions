public class Solution
{
    public int MinStepsToTarget(int[][] grid, int[] target)
    {
        int m = grid.Length, n = grid[0].Length;
        // (bit, dr, dc): 1 up, 2 right, 4 down, 8 left
        var moves = new (int bit, int dr, int dc)[] { (1, -1, 0), (2, 0, 1), (4, 1, 0), (8, 0, -1) };
        var dist = new int[m * n];
        Array.Fill(dist, -1);
        var queue = new Queue<int>();
        for (int r = 0; r < m; r++)
        {
            for (int c = 0; c < n; c++)
            {
                foreach (var (bit, dr, dc) in moves)
                {
                    int nr = r + dr, nc = c + dc;
                    // An open side that points outside the grid is an entrance.
                    if ((grid[r][c] & bit) != 0 && (nr < 0 || nr >= m || nc < 0 || nc >= n))
                    {
                        dist[r * n + c] = 1;
                        queue.Enqueue(r * n + c);
                        break;
                    }
                }
            }
        }
        while (queue.Count > 0)
        {
            int cell = queue.Dequeue();
            int r = cell / n, c = cell % n;
            foreach (var (bit, dr, dc) in moves)
            {
                int nr = r + dr, nc = c + dc;
                if ((grid[r][c] & bit) != 0 && nr >= 0 && nr < m && nc >= 0 && nc < n && dist[nr * n + nc] == -1)
                {
                    dist[nr * n + nc] = dist[cell] + 1;
                    queue.Enqueue(nr * n + nc);
                }
            }
        }
        return dist[target[0] * n + target[1]];
    }
}
