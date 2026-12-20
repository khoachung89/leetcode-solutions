public class Solution
{
    public int MincostTickets(int[] days, int[] costs)
    {
        int last = days[^1];
        var travel = new HashSet<int>(days);
        // dp[d] = cheapest way to cover every travel day up to and including day d.
        var dp = new int[last + 1];
        for (int d = 1; d <= last; d++)
        {
            if (!travel.Contains(d))
            {
                dp[d] = dp[d - 1]; // nothing to cover today
                continue;
            }
            dp[d] = Math.Min(
                dp[d - 1] + costs[0], // 1-day pass bought for today
                Math.Min(
                    dp[Math.Max(0, d - 7)] + costs[1], // 7-day pass covering d-6..d
                    dp[Math.Max(0, d - 30)] + costs[2])); // 30-day pass covering d-29..d
        }
        return dp[last];
    }
}
