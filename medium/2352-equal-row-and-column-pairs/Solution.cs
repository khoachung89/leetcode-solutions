public class Solution
{
    public int EqualPairs(int[][] grid)
    {
        int n = grid.Length;
        var rows = new Dictionary<string, int>();
        foreach (var row in grid)
        {
            string key = string.Join(",", row);
            rows[key] = rows.GetValueOrDefault(key) + 1;
        }
        int count = 0;
        var col = new int[n];
        for (int c = 0; c < n; c++)
        {
            for (int r = 0; r < n; r++) col[r] = grid[r][c];
            count += rows.GetValueOrDefault(string.Join(",", col));
        }
        return count;
    }
}
