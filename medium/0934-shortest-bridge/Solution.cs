public class Solution
{
    public int ShortestBridge(int[][] grid)
    {
        int n = grid.Length;
        var seen = new bool[n, n];
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };

        // 1. Find any land cell and mark its whole island (iterative DFS).
        int sr = -1, sc = -1;
        for (int r = 0; r < n && sr < 0; r++)
            for (int c = 0; c < n; c++)
                if (grid[r][c] == 1) { sr = r; sc = c; break; }
        var queue = new Queue<(int, int)>();
        var stack = new Stack<(int, int)>();
        stack.Push((sr, sc));
        seen[sr, sc] = true;
        while (stack.Count > 0)
        {
            var (r, c) = stack.Pop();
            queue.Enqueue((r, c)); // every cell of the first island is a BFS source
            for (int d = 0; d < 4; d++)
            {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr, nc] && grid[nr][nc] == 1)
                {
                    seen[nr, nc] = true;
                    stack.Push((nr, nc));
                }
            }
        }

        // 2. Multi-source BFS outwards, one layer of water per step.
        int steps = 0;
        while (queue.Count > 0)
        {
            for (int k = queue.Count; k > 0; k--)
            {
                var (r, c) = queue.Dequeue();
                for (int d = 0; d < 4; d++)
                {
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr, nc])
                    {
                        if (grid[nr][nc] == 1) return steps; // reached the second island
                        seen[nr, nc] = true;
                        queue.Enqueue((nr, nc));
                    }
                }
            }
            steps++;
        }
        return -1;
    }
}
