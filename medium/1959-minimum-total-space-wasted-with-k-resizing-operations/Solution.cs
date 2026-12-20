public class Solution
{
    public int MinSpaceWastedKResizing(int[] nums, int k)
    {
        int n = nums.Length;
        int segs = k + 1; // k resizes split the timeline into at most k + 1 blocks
        const long INF = long.MaxValue / 4;
        // dp[i, s]: least waste for the first i moments using exactly s blocks
        var dp = new long[n + 1, segs + 1];
        for (int i = 0; i <= n; i++)
            for (int s = 0; s <= segs; s++) dp[i, s] = INF;
        dp[0, 0] = 0;
        for (int i = 1; i <= n; i++)
        {
            long mx = 0, total = 0;
            for (int l = i - 1; l >= 0; l--)
            {
                // last block is nums[l..i-1]
                mx = Math.Max(mx, nums[l]);
                total += nums[l];
                long cost = mx * (i - l) - total;
                for (int s = 1; s <= segs; s++)
                {
                    long cand = dp[l, s - 1] + cost;
                    if (cand < dp[i, s]) dp[i, s] = cand;
                }
            }
        }
        long best = INF;
        for (int s = 1; s <= segs; s++) best = Math.Min(best, dp[n, s]);
        return (int)best;
    }
}
