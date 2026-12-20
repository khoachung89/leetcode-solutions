public class Solution
{
    public bool PossibleToStamp(int[][] grid, int stampHeight, int stampWidth)
    {
        int m = grid.Length, n = grid[0].Length;
        var pre = new int[m + 1, n + 1];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                pre[i + 1, j + 1] = pre[i, j + 1] + pre[i + 1, j] - pre[i, j] + grid[i][j];

        var diff = new int[m + 2, n + 2];
        for (int i = 0; i + stampHeight <= m; i++)
        {
            for (int j = 0; j + stampWidth <= n; j++)
            {
                int r2 = i + stampHeight, c2 = j + stampWidth;
                if (pre[r2, c2] - pre[i, c2] - pre[r2, j] + pre[i, j] == 0)
                {
                    diff[i + 1, j + 1] += 1;
                    diff[i + 1, c2 + 1] -= 1;
                    diff[r2 + 1, j + 1] -= 1;
                    diff[r2 + 1, c2 + 1] += 1;
                }
            }
        }

        var cover = new int[m + 2, n + 2];
        for (int i = 1; i <= m; i++)
        {
            for (int j = 1; j <= n; j++)
            {
                cover[i, j] = cover[i - 1, j] + cover[i, j - 1] - cover[i - 1, j - 1] + diff[i, j];
                if (grid[i - 1][j - 1] == 0 && cover[i, j] == 0) return false;
            }
        }
        return true;
    }
}
