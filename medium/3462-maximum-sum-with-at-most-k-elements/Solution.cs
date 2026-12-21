public class Solution
{
    public long MaxSum(int[][] grid, int[] limits, int k)
    {
        var pool = new List<int>();
        for (int i = 0; i < grid.Length; i++)
            pool.AddRange(grid[i].OrderByDescending(v => v).Take(limits[i]));
        pool.Sort((a, b) => b.CompareTo(a));
        long total = 0;
        for (int i = 0; i < Math.Min(k, pool.Count); i++) total += pool[i];
        return total;
    }
}
