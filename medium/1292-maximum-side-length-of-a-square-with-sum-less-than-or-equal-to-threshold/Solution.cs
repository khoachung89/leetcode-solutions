public class Solution
{
    public int MaxSideLength(int[][] mat, int threshold)
    {
        int m = mat.Length, n = mat[0].Length;
        // pre[i, j] = sum of mat[0..i-1][0..j-1] (at most 300 * 300 * 10^4, fits in int)
        var pre = new int[m + 1, n + 1];
        int best = 0;
        for (int i = 1; i <= m; i++)
        {
            for (int j = 1; j <= n; j++)
            {
                pre[i, j] = mat[i - 1][j - 1] + pre[i - 1, j] + pre[i, j - 1] - pre[i - 1, j - 1];
                // Only try to beat the current best by one.
                int k = best + 1;
                if (i >= k && j >= k)
                {
                    int s = pre[i, j] - pre[i - k, j] - pre[i, j - k] + pre[i - k, j - k];
                    if (s <= threshold) best = k;
                }
            }
        }
        return best;
    }
}
