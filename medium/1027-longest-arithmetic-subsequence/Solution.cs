public class Solution
{
    public int LongestArithSeqLength(int[] nums)
    {
        int n = nums.Length;
        // dp[i][d] = length of the longest arithmetic subsequence ending at i with difference d
        var dp = new Dictionary<int, int>[n];
        int best = Math.Min(n, 2);
        for (int i = 0; i < n; i++)
        {
            dp[i] = new Dictionary<int, int>();
            for (int j = 0; j < i; j++)
            {
                int d = nums[i] - nums[j];
                int length = (dp[j].TryGetValue(d, out int prev) ? prev : 1) + 1; // extend, or start a pair
                if (!dp[i].TryGetValue(d, out int cur) || length > cur)
                {
                    dp[i][d] = length;
                    if (length > best) best = length;
                }
            }
        }
        return best;
    }
}
