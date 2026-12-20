public class Solution
{
    public int PaintWalls(int[] cost, int[] time)
    {
        int n = cost.Length;
        const int INF = int.MaxValue / 2;
        // dp[j]: least cost for paid walls that "cover" j walls (each paid wall covers itself + time[i] free ones)
        var dp = new int[n + 1];
        Array.Fill(dp, INF);
        dp[0] = 0;
        for (int i = 0; i < n; i++)
        {
            for (int j = n; j > 0; j--)
            {
                int prev = dp[Math.Max(0, j - time[i] - 1)];
                if (prev + cost[i] < dp[j]) dp[j] = prev + cost[i];
            }
        }
        return dp[n];
    }
}
