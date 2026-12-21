public class Solution
{
    public int MaximumAmount(int[][] coins)
    {
        int m = coins.Length, n = coins[0].Length;
        const int Neg = -1_000_000_000; // unreachable; far below any real amount
        // dp[j, k]: best amount on reaching column j of the current row having neutralised k robbers
        var dp = new int[n, 3];
        var prev = new int[3];
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < n; j++)
            {
                int v = coins[i][j];
                for (int k = 0; k < 3; k++)
                {
                    if (i == 0 && j == 0) prev[k] = k == 0 ? 0 : Neg; // start before the first cell with nothing used
                    else
                    {
                        int up = i > 0 ? dp[j, k] : Neg;
                        int left = j > 0 ? dp[j - 1, k] : Neg;
                        prev[k] = Math.Max(up, left);
                    }
                }
                for (int k = 0; k < 3; k++)
                {
                    int best = prev[k] + v; // pay or collect the cell
                    if (v < 0 && k > 0) best = Math.Max(best, prev[k - 1]); // neutralise this robber
                    dp[j, k] = best;
                }
            }
        }
        return Math.Max(dp[n - 1, 0], Math.Max(dp[n - 1, 1], dp[n - 1, 2]));
    }
}
