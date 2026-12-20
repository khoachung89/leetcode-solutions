public class Solution
{
    public int[] FindColumnWidth(int[][] grid)
    {
        var ans = new int[grid[0].Length];
        // Width of a number = characters in its decimal form, the minus sign included.
        foreach (var row in grid)
            for (int j = 0; j < row.Length; j++)
                ans[j] = Math.Max(ans[j], row[j].ToString().Length);
        return ans;
    }
}
