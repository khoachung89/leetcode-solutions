public class Solution
{
    public int MinDays(int n)
    {
        // A streak of k days earns k(k+1)/2 points and costs k + 1 days (with the skip after it);
        // the last streak needs no skip, hence dp[0] = -1.
        var dp = new int[n + 1];
        Array.Fill(dp, 1 << 30);
        dp[0] = -1;
        for (int k = 1; k * (k + 1) / 2 <= n; k++)
        {
            int t = k * (k + 1) / 2, c = k + 1;
            for (int s = t; s <= n; s++)
            {
                int v = dp[s - t] + c;
                if (v < dp[s]) dp[s] = v;
            }
        }
        return dp[n];
    }
}
