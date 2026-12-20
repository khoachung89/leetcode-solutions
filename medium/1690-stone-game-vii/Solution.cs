public class Solution
{
    public int StoneGameVII(int[] stones)
    {
        int n = stones.Length;
        var prefix = new int[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stones[i];
        // dp[j] = best score difference (mover minus other) on stones[i..j]
        var dp = new int[n];
        for (int i = n - 2; i >= 0; i--)
        {
            for (int j = i + 1; j < n; j++)
            {
                int takeLeft = prefix[j + 1] - prefix[i + 1] - dp[j];
                int takeRight = prefix[j] - prefix[i] - dp[j - 1];
                dp[j] = Math.Max(takeLeft, takeRight);
            }
        }
        return dp[n - 1];
    }
}
