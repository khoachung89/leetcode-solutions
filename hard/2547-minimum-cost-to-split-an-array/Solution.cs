public class Solution
{
    public int MinCost(int[] nums, int k)
    {
        int n = nums.Length;
        long[] dp = new long[n + 1];
        int[] cnt = new int[n];
        for (int i = 1; i <= n; i++)
        {
            Array.Clear(cnt, 0, n);
            int trimmed = 0;
            long best = long.MaxValue;
            for (int j = i - 1; j >= 0; j--)
            {
                int x = nums[j];
                cnt[x]++;
                if (cnt[x] == 2) trimmed += 2;
                else if (cnt[x] > 2) trimmed += 1;
                best = Math.Min(best, dp[j] + k + trimmed);
            }
            dp[i] = best;
        }
        return (int)dp[n];
    }
}
