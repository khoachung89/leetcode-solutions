public class Solution
{
    public int MaximumLength(int[] nums, int k)
    {
        // dp[prev, cur] = longest valid subsequence whose last two remainders are prev, cur
        var dp = new int[k, k];
        int best = 0;
        foreach (int x in nums)
        {
            int r = x % k;
            for (int p = 0; p < k; p++)
            {
                int v = dp[r, p] + 1; // extend a subsequence ending ..., r, p with a value of remainder r
                dp[p, r] = v;
                if (v > best) best = v;
            }
        }
        return best;
    }
}
