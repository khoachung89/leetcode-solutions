public class Solution
{
    public int MinimumFinishTime(int[][] tires, int changeTime, int numLaps)
    {
        const long Inf = long.MaxValue / 4;
        var best = new long[numLaps + 1];
        Array.Fill(best, Inf);
        foreach (var tire in tires)
        {
            long f = tire[0], r = tire[1];
            long lap = f, total = 0;
            for (int k = 1; k <= numLaps; k++)
            {
                total += lap;
                best[k] = Math.Min(best[k], total);
                lap *= r;
                if (lap >= changeTime + f) break;
            }
        }
        var dp = new long[numLaps + 1];
        Array.Fill(dp, Inf);
        dp[0] = -changeTime;
        for (int i = 1; i <= numLaps; i++)
        {
            for (int k = 1; k <= i && best[k] != Inf; k++)
                dp[i] = Math.Min(dp[i], dp[i - k] + changeTime + best[k]);
        }
        return (int)dp[numLaps];
    }
}
