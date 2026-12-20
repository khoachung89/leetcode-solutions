public class Solution
{
    public int MinFallingPathSum(int[][] grid)
    {
        int n = grid.Length;
        // Best path sums ending at each column of the previous row are summarised by
        // the smallest value, its column, and the second smallest value.
        int best1 = 0, best1Col = -1, best2 = 0;
        foreach (var row in grid)
        {
            int n1 = int.MaxValue, n1Col = -1, n2 = int.MaxValue;
            for (int c = 0; c < n; c++)
            {
                // Coming from the same column as the previous minimum is not allowed.
                int cur = row[c] + (c == best1Col ? best2 : best1);
                if (cur < n1)
                {
                    n2 = n1;
                    n1 = cur;
                    n1Col = c;
                }
                else if (cur < n2)
                {
                    n2 = cur;
                }
            }
            best1 = n1;
            best1Col = n1Col;
            best2 = n2;
        }
        return best1;
    }
}
