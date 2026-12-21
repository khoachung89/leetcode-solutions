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
            // doubling then halving collapses to pure doubling or pure halving
            var options = new Dictionary<int, int>();
            for (int v = x, c = 0; v <= sum; v *= 2, c++) options[v] = c;
            for (int v = x / 2, c = 1; v > 0; v /= 2, c++)
            {
                if (v <= sum && !options.ContainsKey(v)) options[v] = c;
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
