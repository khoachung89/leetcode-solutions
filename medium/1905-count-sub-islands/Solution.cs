public class Solution
{
    public int CountSubIslands(int[][] grid1, int[][] grid2)
    {
        int m = grid2.Length, n = grid2[0].Length;
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };
        int count = 0;
        var stack = new Stack<(int, int)>();
        for (int r = 0; r < m; r++)
        {
            for (int c = 0; c < n; c++)
            {
                if (grid2[r][c] != 1) continue;
                // Flood the whole island of grid2 (iteratively), marking cells 0.
                bool inside = true;
                grid2[r][c] = 0;
                stack.Push((r, c));
                while (stack.Count > 0)
                {
                    var (i, j) = stack.Pop();
                    if (grid1[i][j] == 0) inside = false; // keep flooding so the island is consumed
                    for (int d = 0; d < 4; d++)
                    {
                        int x = i + dr[d], y = j + dc[d];
                        if (x >= 0 && x < m && y >= 0 && y < n && grid2[x][y] == 1)
                        {
                            grid2[x][y] = 0;
                            stack.Push((x, y));
                        }
                    }
                }
                if (inside) count++;
            }
        }
        return count;
    }
}
