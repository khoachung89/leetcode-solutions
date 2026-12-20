public class Solution
{
    public int ConstrainedSubsetSum(int[] nums, int k)
    {
        int n = nums.Length;
        var dp = new int[n]; // dp[i] = best sum of a valid subsequence ending at i
        var dq = new int[n]; // indices with decreasing dp values, all within the last k
        int head = 0, tail = 0, best = nums[0];
        for (int i = 0; i < n; i++)
        {
            if (head < tail && dq[head] < i - k) head++; // too far back to be the previous pick
            dp[i] = nums[i] + Math.Max(0, head < tail ? dp[dq[head]] : 0);
            best = Math.Max(best, dp[i]);
            while (head < tail && dp[dq[tail - 1]] <= dp[i]) tail--; // never better than i later
            dq[tail++] = i;
        }
        return best;
    }
}
