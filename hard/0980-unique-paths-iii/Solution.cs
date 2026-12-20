public class Solution
{
    private static readonly int[] Dr = { 1, -1, 0, 0 };
    private static readonly int[] Dc = { 0, 0, 1, -1 };
    private int[][] g;
    private int rows, cols;

    public int UniquePathsIII(int[][] grid)
    {
        g = grid;
        rows = grid.Length;
        cols = grid[0].Length;
        int todo = 0, sr = 0, sc = 0; // todo: cells the path must step on, empty cells plus the end
        for (int r = 0; r < rows; r++)
        {
            for (int c = 0; c < cols; c++)
            {
                if (grid[r][c] != -1) todo++;
                if (grid[r][c] == 1) { sr = r; sc = c; }
            }
        }
        return Dfs(sr, sc, todo);
    }

    // left = cells still to visit, counting (r, c) itself.
    private int Dfs(int r, int c, int left)
    {
        if (g[r][c] == 2) return left == 1 ? 1 : 0;
        int saved = g[r][c];
        g[r][c] = -1; // mark visited
        int count = 0;
        for (int d = 0; d < 4; d++)
        {
            int nr = r + Dr[d], nc = c + Dc[d];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr][nc] != -1)
            {
                count += Dfs(nr, nc, left - 1);
            }
        }
        g[r][c] = saved; // undo
        return count;
    }
}
