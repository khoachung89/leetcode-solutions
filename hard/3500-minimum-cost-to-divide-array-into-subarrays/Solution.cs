public class Solution
{
    public long MinimumCost(int[] nums, int[] cost, int k)
    {
        int n = nums.Length;
        var pn = new long[n + 1]; // prefix sums of nums
        var pc = new long[n + 1]; // prefix sums of cost
        for (int i = 0; i < n; i++)
        {
            pn[i + 1] = pn[i] + nums[i];
            pc[i + 1] = pc[i] + cost[i];
        }
        // k * (index of a subarray) * (its cost) summed over all subarrays equals
        // k * (sum over each subarray start l of cost[l..n-1]), so the index disappears
        var dp = new long[n + 1]; // dp[r] = best cost to split the first r elements
        for (int r = 1; r <= n; r++)
        {
            long best = long.MaxValue;
            for (int l = 0; l < r; l++)
            {
                long cand = dp[l] + pn[r] * (pc[r] - pc[l]) + k * (pc[n] - pc[l]);
                if (cand < best) best = cand;
            }
            dp[r] = best;
        }
        return dp[n];
    }
}
