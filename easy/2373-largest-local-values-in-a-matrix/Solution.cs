public class Solution
{
    public int[][] LargestLocal(int[][] grid)
    {
        int n = grid.Length;
        var res = new int[n - 2][];
        for (int i = 0; i + 2 < n; i++)
        {
            res[i] = new int[n - 2];
            for (int j = 0; j + 2 < n; j++)
            {
                int m = 0;
                for (int r = i; r < i + 3; r++)
                    for (int c = j; c < j + 3; c++) m = Math.Max(m, grid[r][c]);
                res[i][j] = m;
            }
        }
        return res;
    }
}
