public class Solution
{
    private static readonly int[] Dr = { 1, -1, 0, 0 };
    private static readonly int[] Dc = { 0, 0, 1, -1 };

    public int GetMaximumGold(int[][] grid)
    {
        int best = 0;
        for (int r = 0; r < grid.Length; r++)
            for (int c = 0; c < grid[0].Length; c++)
                if (grid[r][c] > 0) best = Math.Max(best, Dfs(grid, r, c));
        return best;
    }

    private static int Dfs(int[][] grid, int r, int c)
    {
        int gold = grid[r][c];
        grid[r][c] = 0; // mark as visited on the current path
        int best = 0;
        for (int d = 0; d < 4; d++)
        {
            int nr = r + Dr[d], nc = c + Dc[d];
            if (nr >= 0 && nr < grid.Length && nc >= 0 && nc < grid[0].Length && grid[nr][nc] > 0)
                best = Math.Max(best, Dfs(grid, nr, nc));
        }
        grid[r][c] = gold; // undo: the cell is free again for other paths
        return gold + best;
    }
}
