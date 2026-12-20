public class Solution
{
    public int MaxResult(int[] nums, int k)
    {
        int n = nums.Length;
        var dp = new long[n]; // dp[i] = best score of a path from 0 that ends at i
        dp[0] = nums[0];
        var dq = new int[n]; // indices with decreasing dp values
        int head = 0, tail = 0;
        dq[tail++] = 0;
        for (int i = 1; i < n; i++)
        {
            if (dq[head] < i - k) head++; // front index is out of jump range
            dp[i] = nums[i] + dp[dq[head]];
            while (tail > head && dp[dq[tail - 1]] <= dp[i]) tail--; // dominated
            dq[tail++] = i;
        }
        return (int)dp[n - 1];
    }
}
