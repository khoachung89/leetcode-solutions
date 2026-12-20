public class Solution
{
    public int MaxCoins(int[] nums)
    {
        int m = nums.Length + 2;
        var vals = new int[m]; // virtual balloons of value 1 at both ends
        vals[0] = vals[m - 1] = 1;
        for (int i = 0; i < nums.Length; i++) vals[i + 1] = nums[i];
        // dp[l, r] = best coins from bursting every balloon strictly between l and r
        var dp = new int[m, m];
        for (int gap = 2; gap < m; gap++)
        {
            for (int l = 0; l + gap < m; l++)
            {
                int r = l + gap, best = 0;
                for (int k = l + 1; k < r; k++) // k is the LAST balloon burst inside (l, r)
                {
                    int coins = dp[l, k] + vals[l] * vals[k] * vals[r] + dp[k, r];
                    if (coins > best) best = coins;
                }
                dp[l, r] = best;
            }
        }
        return dp[0, m - 1];
    }
}
