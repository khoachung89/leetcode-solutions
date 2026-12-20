public class Solution
{
    public bool PredictTheWinner(int[] nums)
    {
        int n = nums.Length;
        // dp[j] = best score difference (mover minus opponent) on nums[i..j]
        var dp = (int[])nums.Clone();
        for (int i = n - 2; i >= 0; i--)
        {
            for (int j = i + 1; j < n; j++)
            {
                dp[j] = Math.Max(nums[i] - dp[j], nums[j] - dp[j - 1]);
            }
        }
        return dp[n - 1] >= 0; // a tie counts as a win for player 1
    }
}
