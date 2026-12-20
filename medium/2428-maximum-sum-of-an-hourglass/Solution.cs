public class Solution
{
    public int MaxSum(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length, best = 0;
        for (int i = 0; i + 2 < m; i++)
        {
            int[] top = grid[i], mid = grid[i + 1], bot = grid[i + 2];
            for (int j = 0; j + 2 < n; j++)
            {
                int s = top[j] + top[j + 1] + top[j + 2] + mid[j + 1] + bot[j] + bot[j + 1] + bot[j + 2];
                if (s > best) best = s;
            }
        }
        return best;
    }
}
