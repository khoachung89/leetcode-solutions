public class Solution
{
    public int OrderOfLargestPlusSign(int n, int[][] mines)
    {
        // dp[r, c] ends as the shortest of the four arms of ones through (r, c).
        var dp = new int[n, n];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++) dp[r, c] = n;
        foreach (var m in mines) dp[m[0], m[1]] = 0;
        for (int i = 0; i < n; i++)
        {
            int left = 0, right = 0, up = 0, down = 0;
            for (int j = 0; j < n; j++)
            {
                int k = n - 1 - j;
                left = dp[i, j] != 0 ? left + 1 : 0;
                dp[i, j] = Math.Min(dp[i, j], left);
                right = dp[i, k] != 0 ? right + 1 : 0;
                dp[i, k] = Math.Min(dp[i, k], right);
                up = dp[j, i] != 0 ? up + 1 : 0;
                dp[j, i] = Math.Min(dp[j, i], up);
                down = dp[k, i] != 0 ? down + 1 : 0;
                dp[k, i] = Math.Min(dp[k, i], down);
            }
        }
        int best = 0;
        foreach (var v in dp) best = Math.Max(best, v);
        return best;
    }
}
