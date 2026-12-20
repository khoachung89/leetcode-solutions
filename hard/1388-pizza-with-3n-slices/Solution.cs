public class Solution
{
    public int MaxSizeSlices(int[] slices)
    {
        int n = slices.Length, pick = n / 3;
        // On the circle the first and the last slice are neighbours: drop one of them.
        return Math.Max(Best(slices, 1, n - 1, pick), Best(slices, 0, n - 2, pick));
    }

    // Best sum from slices[from..to] taking at most `pick`, no two adjacent.
    private static int Best(int[] slices, int from, int to, int pick)
    {
        int m = to - from + 1;
        var dp = new int[m + 1, pick + 1];
        for (int i = 1; i <= m; i++)
        {
            for (int j = 1; j <= pick; j++)
            {
                int take = (i >= 2 ? dp[i - 2, j - 1] : 0) + slices[from + i - 1];
                dp[i, j] = Math.Max(dp[i - 1, j], take);
            }
        }
        return dp[m, pick];
    }
}
