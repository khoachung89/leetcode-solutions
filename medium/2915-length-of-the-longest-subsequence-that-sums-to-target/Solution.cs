public class Solution
{
    public int LengthOfLongestSubsequence(IList<int> nums, int target)
    {
        var dp = new int[target + 1]; // dp[s] = longest subsequence with sum s, -1 = unreachable
        Array.Fill(dp, -1);
        dp[0] = 0;
        foreach (int x in nums)
            for (int s = target; s >= x; s--) // downwards: each element used once
                if (dp[s - x] != -1 && dp[s - x] + 1 > dp[s]) dp[s] = dp[s - x] + 1;
        return dp[target];
    }
}
