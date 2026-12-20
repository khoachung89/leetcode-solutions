public class Solution
{
    public long MostPoints(int[][] questions)
    {
        int n = questions.Length;
        var dp = new long[n + 1]; // dp[i] = best score using questions i..n-1
        for (int i = n - 1; i >= 0; i--)
        {
            long next = (long)i + questions[i][1] + 1;
            long take = questions[i][0] + (next < n ? dp[next] : 0);
            dp[i] = Math.Max(dp[i + 1], take);
        }
        return dp[0];
    }
}
