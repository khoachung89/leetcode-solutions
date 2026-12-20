public class Solution
{
    public int MinPathCost(int[][] grid, int[][] moveCost)
    {
        int n = grid[0].Length;
        var dp = (int[])grid[0].Clone(); // dp[j]: cheapest path ending at column j of the current row
        for (int i = 1; i < grid.Length; i++)
        {
            var nxt = new int[n];
            for (int j = 0; j < n; j++)
            {
                int best = int.MaxValue;
                for (int p = 0; p < n; p++) best = Math.Min(best, dp[p] + moveCost[grid[i - 1][p]][j]);
                nxt[j] = best + grid[i][j];
            }
            dp = nxt;
        }
        return dp.Min();
    }
}
