public class Solution
{
    public int MaximalSquare(char[][] matrix)
    {
        int cols = matrix[0].Length;
        // dp[j] = side of the largest all-'1' square whose bottom-right corner is (row, j).
        var dp = new int[cols + 1];
        int best = 0;
        foreach (var row in matrix)
        {
            int diag = 0; // dp value of (row - 1, j - 1)
            for (int j = 1; j <= cols; j++)
            {
                int above = dp[j];
                if (row[j - 1] == '1')
                {
                    dp[j] = Math.Min(Math.Min(dp[j], dp[j - 1]), diag) + 1;
                    best = Math.Max(best, dp[j]);
                }
                else
                {
                    dp[j] = 0;
                }
                diag = above;
            }
        }
        return best * best;
    }
}
