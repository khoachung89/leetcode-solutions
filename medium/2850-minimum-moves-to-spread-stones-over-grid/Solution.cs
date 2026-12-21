public class Solution
{
    public int MinimumMoves(int[][] grid)
    {
        var empty = new List<(int r, int c)>(); // cells that need a stone
        var extra = new List<(int r, int c)>(); // one entry per surplus stone
        for (int r = 0; r < 3; r++)
            for (int c = 0; c < 3; c++)
            {
                if (grid[r][c] == 0) empty.Add((r, c));
                else for (int s = 1; s < grid[r][c]; s++) extra.Add((r, c));
            }
        int m = empty.Count;
        var used = new bool[m];
        int best = int.MaxValue;

        // assign the i-th surplus stone to some still-empty cell
        void Dfs(int i, int cost)
        {
            if (cost >= best) return;
            if (i == m)
            {
                best = cost;
                return;
            }
            var (r, c) = extra[i];
            for (int j = 0; j < m; j++)
            {
                if (used[j]) continue;
                used[j] = true;
                Dfs(i + 1, cost + Math.Abs(r - empty[j].r) + Math.Abs(c - empty[j].c));
                used[j] = false;
            }
        }

        Dfs(0, 0);
        return best;
    }
}
