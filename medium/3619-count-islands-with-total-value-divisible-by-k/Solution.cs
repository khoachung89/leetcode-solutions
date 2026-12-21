public class Solution
{
    public int CountIslands(int[][] grid, int k)
    {
        int m = grid.Length, n = grid[0].Length;
        var seen = new bool[m, n];
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        int count = 0;
        var stack = new Stack<(int, int)>();
        for (int sr = 0; sr < m; sr++)
        {
            for (int sc = 0; sc < n; sc++)
            {
                if (grid[sr][sc] == 0 || seen[sr, sc]) continue;
                // iterative DFS over one island, summing modulo k
                seen[sr, sc] = true;
                stack.Push((sr, sc));
                long total = 0;
                while (stack.Count > 0)
                {
                    var (r, c) = stack.Pop();
                    total = (total + grid[r][c]) % k;
                    for (int d = 0; d < 4; d++)
                    {
                        int nr = r + dr[d], nc = c + dc[d];
                        if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] > 0 && !seen[nr, nc])
                        {
                            seen[nr, nc] = true;
                            stack.Push((nr, nc));
                        }
                    }
                }
                if (total == 0) count++;
            }
        }
        return count;
    }
}
