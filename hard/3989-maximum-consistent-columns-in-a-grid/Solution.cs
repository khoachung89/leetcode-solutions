public class Solution
{
    public int MaxConsistentColumns(int[][] grid, int limit)
    {
        int m = grid.Length, n = grid[0].Length;
        bool Fits(int a, int b)
        {
            for (int r = 0; r < m; r++)
                if (Math.Abs(grid[r][a] - grid[r][b]) > limit) return false;
            return true;
        }
        // best[j] = most columns kept when column j is the last kept one.
        var best = new int[n];
        int answer = 0;
        for (int j = 0; j < n; j++)
        {
            best[j] = 1;
            for (int i = 0; i < j; i++)
                if (best[i] + 1 > best[j] && Fits(i, j)) best[j] = best[i] + 1;
            answer = Math.Max(answer, best[j]);
        }
        return answer;
    }
}
