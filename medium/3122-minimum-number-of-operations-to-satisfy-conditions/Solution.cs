public class Solution
{
    public int MinimumOperations(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var prev = new int[10]; // prev[v]: best cost so far with the previous column all v
        for (int j = 0; j < n; j++)
        {
            var count = new int[10];
            for (int i = 0; i < m; i++) count[grid[i][j]]++;
            var cur = new int[10];
            for (int v = 0; v < 10; v++)
            {
                int best = j == 0 ? 0 : int.MaxValue;
                if (j > 0)
                    for (int u = 0; u < 10; u++)
                        if (u != v) best = Math.Min(best, prev[u]);
                cur[v] = best + (m - count[v]);
            }
            prev = cur;
        }
        return prev.Min();
    }
}
