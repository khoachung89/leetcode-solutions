public class Solution
{
    public int MinSideJumps(int[] obstacles)
    {
        const int INF = int.MaxValue / 2;
        var dp = new[] { 1, 0, 1 }; // jumps needed to stand in lane 1, 2, 3 at point 0
        for (int i = 1; i < obstacles.Length; i++)
        {
            int o = obstacles[i];
            if (o != 0) dp[o - 1] = INF; // cannot stand on a rock
            int best = Math.Min(dp[0], Math.Min(dp[1], dp[2]));
            for (int lane = 0; lane < 3; lane++)
            {
                // Either keep going straight, or jump sideways here from the cheapest lane.
                if (lane != o - 1) dp[lane] = Math.Min(dp[lane], best + 1);
            }
        }
        return Math.Min(dp[0], Math.Min(dp[1], dp[2]));
    }
}
