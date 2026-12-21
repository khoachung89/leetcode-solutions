public class Solution
{
    public int[][] ConstructProductMatrix(int[][] grid)
    {
        const long MOD = 12345;
        int n = grid.Length, m = grid[0].Length;
        var ans = new int[n][];
        for (int i = 0; i < n; i++) ans[i] = new int[m];
        // first pass from the end: ans holds the product of everything after the cell
        long suffix = 1;
        for (int i = n - 1; i >= 0; i--)
            for (int j = m - 1; j >= 0; j--)
            {
                ans[i][j] = (int)suffix;
                suffix = suffix * (grid[i][j] % MOD) % MOD;
            }
        // second pass from the start: multiply in the product of everything before it
        long prefix = 1;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++)
            {
                ans[i][j] = (int)(ans[i][j] * prefix % MOD);
                prefix = prefix * (grid[i][j] % MOD) % MOD;
            }
        return ans;
    }
}
