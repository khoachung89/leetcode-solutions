public class Solution
{
    public int NearestExit(char[][] maze, int[] entrance)
    {
        int m = maze.Length, n = maze[0].Length;
        var seen = new bool[m, n];
        seen[entrance[0], entrance[1]] = true;
        var queue = new Queue<(int r, int c, int d)>();
        queue.Enqueue((entrance[0], entrance[1], 0));
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };
        while (queue.Count > 0)
        {
            var (r, c, d) = queue.Dequeue();
            for (int k = 0; k < 4; k++)
            {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen[nr, nc] || maze[nr][nc] != '.') continue;
                if (nr == 0 || nr == m - 1 || nc == 0 || nc == n - 1) return d + 1;
                seen[nr, nc] = true;
                queue.Enqueue((nr, nc, d + 1));
            }
        }
        return -1;
    }
}
