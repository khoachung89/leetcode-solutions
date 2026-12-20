public class Solution
{
    public string StoneGameIII(int[] stoneValue)
    {
        int n = stoneValue.Length;
        var dp = new int[4]; // dp[i % 4]: best score difference for the mover from i
        for (int i = n - 1; i >= 0; i--)
        {
            int best = int.MinValue;
            int take = 0;
            for (int k = 0; k < 3 && i + k < n; k++)
            {
                take += stoneValue[i + k];
                best = Math.Max(best, take - dp[(i + k + 1) % 4]);
            }
            dp[i % 4] = best;
        }
        int diff = dp[0];
        return diff > 0 ? "Alice" : diff < 0 ? "Bob" : "Tie";
    }
}
