public class Solution
{
    public long CountQuadruplets(int[] nums)
    {
        int n = nums.Length;
        long[] dp = new long[n];
        long ans = 0;
        for (int cur = 0; cur < n; cur++)
        {
            int smaller = 0;
            int v = nums[cur];
            for (int j = 0; j < cur; j++)
            {
                if (nums[j] < v)
                {
                    smaller++;
                    ans += dp[j];
                }
                else
                {
                    dp[j] += smaller;
                }
            }
        }
        return ans;
    }
}
