public class Solution
{
    public IList<int> ZigzagTraversal(int[][] grid)
    {
        var result = new List<int>();
        bool take = true; // the skip pattern runs across row boundaries
        for (int r = 0; r < grid.Length; r++)
        {
            int n = grid[r].Length;
            for (int k = 0; k < n; k++)
            {
                int v = r % 2 == 0 ? grid[r][k] : grid[r][n - 1 - k];
                if (take) result.Add(v);
                take = !take;
            }
        }
        return result;
    }
}
