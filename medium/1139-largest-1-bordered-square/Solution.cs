public class Solution
{
    public int Largest1BorderedSquare(int[][] grid)
    {
        int m = grid.Length, n = grid[0].Length;
        var left = new int[m + 1, n + 1];
        var up = new int[m + 1, n + 1];
        int best = 0;
        for (int i = 1; i <= m; i++)
        {
            for (int j = 1; j <= n; j++)
            {
                if (grid[i - 1][j - 1] == 0) continue;
                left[i, j] = left[i, j - 1] + 1;
                up[i, j] = up[i - 1, j] + 1;
                for (int k = Math.Min(left[i, j], up[i, j]); k > best; k--)
                {
                    if (up[i, j - k + 1] >= k && left[i - k + 1, j] >= k)
                    {
                        best = k;
                        break;
                    }
                }
            }
        }
        return best * best;
    }
}
