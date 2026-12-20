public class Solution
{
    public int Racecar(int target)
    {
        // dp[t] = fewest instructions to reach position t from 0 with speed +1.
        var dp = new int[target + 1];
        for (int t = 1; t <= target; t++)
        {
            int n = 32 - System.Numerics.BitOperations.LeadingZeroCount((uint)t); // 2^n - 1 >= t
            if ((1 << n) - 1 == t)
            {
                dp[t] = n;
                continue;
            }
            // Overshoot to 2^n - 1, reverse, then cover the gap backwards.
            int best = n + 1 + dp[(1 << n) - 1 - t];
            // Stop short at 2^(n-1) - 1, reverse, back up m A's, reverse again.
            for (int m = 0; m < n - 1; m++)
            {
                int rest = t - (1 << (n - 1)) + (1 << m);
                best = Math.Min(best, n - 1 + 1 + m + 1 + dp[rest]);
            }
            dp[t] = best;
        }
        return dp[target];
    }
}
