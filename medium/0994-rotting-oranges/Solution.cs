public class Solution
{
    public int OrangesRotting(int[][] grid)
    {
        int rows = grid.Length, cols = grid[0].Length;
        var g = grid.Select(row => (int[])row.Clone()).ToArray(); // work on a copy
        var frontier = new List<(int r, int c)>();
        int fresh = 0;
        for (int r = 0; r < rows; r++)
        {
            for (int c = 0; c < cols; c++)
            {
                if (g[r][c] == 2) frontier.Add((r, c));
                else if (g[r][c] == 1) fresh++;
            }
        }
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        int minutes = 0;
        // Multi-source BFS: every rotten orange spreads at the same time, one ring per minute.
        while (frontier.Count > 0 && fresh > 0)
        {
            var next = new List<(int r, int c)>();
            foreach (var (r, c) in frontier)
            {
                for (int d = 0; d < 4; d++)
                {
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr][nc] == 1)
                    {
                        g[nr][nc] = 2;
                        fresh--;
                        next.Add((nr, nc));
                    }
                }
            }
            frontier = next;
            minutes++;
        }
        return fresh == 0 ? minutes : -1;
    }
}
