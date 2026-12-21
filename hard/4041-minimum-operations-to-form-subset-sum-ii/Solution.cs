public class Solution
{
    public int MinOperations(int[] nums, int sum)
    {
        const int INF = int.MaxValue / 2;
        var dp = new int[sum + 1]; // dp[s] = fewest operations for a chosen subset summing to s
        Array.Fill(dp, INF);
        dp[0] = 0;
        foreach (int x in nums)
        {
            // any sequence is worth (x >> d) << m for some d halvings and m doublings
            var options = new Dictionary<int, int>();
            for (int b = x, d = 0; b > 0; b /= 2, d++)
            {
                for (int v = b, m = 0; v <= sum; v *= 2, m++)
                {
                    if (!options.TryGetValue(v, out int old) || old > d + m) options[v] = d + m;
                }
            }
            var next = (int[])dp.Clone();
            foreach (var (v, c) in options)
            {
                for (int s = sum; s >= v; s--)
                {
                    int cand = dp[s - v] + c;
                    if (cand < next[s]) next[s] = cand;
                }
            }
            dp = next;
        }
        return dp[sum] >= INF ? -1 : dp[sum];
    }
}
