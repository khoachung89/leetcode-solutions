public class Solution
{
    public int MaxIncreaseKeepingSkyline(int[][] grid)
    {
        int n = grid.Length, m = grid[0].Length;
        var rowMax = new int[n];
        var colMax = new int[m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++)
            {
                rowMax[r] = Math.Max(rowMax[r], grid[r][c]);
                colMax[c] = Math.Max(colMax[c], grid[r][c]);
            }
        int total = 0;
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++)
                total += Math.Min(rowMax[r], colMax[c]) - grid[r][c]; // tallest height both views allow
        return total;
    }
}
