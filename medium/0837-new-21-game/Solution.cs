public class Solution
{
    public double New21Game(int n, int k, int maxPts)
    {
        // Every final score is below k + maxPts; if all of them are <= n the answer is 1.
        if (k == 0 || n >= k - 1 + maxPts) return 1.0;
        // dp[i] = probability that the score is ever exactly i.
        var dp = new double[n + 1];
        dp[0] = 1.0;
        double window = 1.0; // sum of dp[j] for the scores j < k that can reach i in one draw
        double result = 0.0;
        for (int i = 1; i <= n; i++)
        {
            dp[i] = window / maxPts;
            if (i < k) window += dp[i]; // still drawing from i
            else result += dp[i]; // stopped at i, which is <= n
            if (i - maxPts >= 0 && i - maxPts < k) window -= dp[i - maxPts]; // too far to reach i + 1
        }
        return result;
    }
}
