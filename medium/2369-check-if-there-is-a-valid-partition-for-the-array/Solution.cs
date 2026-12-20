public class Solution
{
    public bool ValidPartition(int[] nums)
    {
        int n = nums.Length;
        var dp = new bool[n + 1]; // dp[i]: the first i elements can be split validly
        dp[0] = true;
        for (int i = 2; i <= n; i++)
        {
            int a = nums[i - 2], b = nums[i - 1];
            if (dp[i - 2] && a == b)
            {
                dp[i] = true;
            }
            else if (i >= 3 && dp[i - 3])
            {
                int c = nums[i - 3];
                if ((c == a && a == b) || (a == c + 1 && b == a + 1)) dp[i] = true;
            }
        }
        return dp[n];
    }
}
