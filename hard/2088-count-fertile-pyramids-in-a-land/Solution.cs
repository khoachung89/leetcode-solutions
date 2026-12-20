public class Solution
{
    public int CountPyramids(int[][] grid)
    {
        return Count(Enumerable.Reverse(grid)) + Count(grid);
    }

    // h[j]: height of the tallest pyramid with apex at (row, j),
    // growing towards the rows processed before it.
    private static int Count(IEnumerable<int[]> rows)
    {
        int total = 0;
        int[] below = null;
        foreach (var row in rows)
        {
            int n = row.Length;
            below ??= new int[n];
            var cur = new int[n];
            for (int j = 0; j < n; j++)
            {
                if (row[j] == 0) continue;
                if (j == 0 || j == n - 1) cur[j] = 1;
                else cur[j] = 1 + Math.Min(below[j - 1], Math.Min(below[j], below[j + 1]));
                total += cur[j] - 1; // heights 2..h are all valid pyramids
            }
            below = cur;
        }
        return total;
    }
}
