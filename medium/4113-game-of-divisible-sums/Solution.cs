public class Solution
{
    public long MaxDifference(int[] nums)
    {
        int n = nums.Length;
        long d1 = 0, d2 = 0; // dp[i + 1], dp[i + 2]
        for (int i = n - 1; i >= 0; i--)
        {
            long s = nums[i];
            long best = s % 3 == 0 ? s - d1 : s + d1;
            if (i + 1 < n)
            {
                long s2 = s + nums[i + 1];
                best = Math.Max(best, s2 % 3 == 0 ? s2 - d2 : s2 + d2);
            }
            d2 = d1;
            d1 = best;
        }
        return d1;
    }
}
