using System.Numerics;

public class Solution
{
    public int MaximumANDSum(int[] nums, int numSlots)
    {
        // Each slot has two seats: seat j belongs to slot j / 2 + 1.
        // dp[mask] = best sum after placing nums[0 .. popcount(mask) - 1] into the seats in mask.
        int seats = 2 * numSlots;
        int n = nums.Length;
        int[] dp = new int[1 << seats];
        Array.Fill(dp, -1);
        dp[0] = 0;
        int best = 0;
        for (int mask = 0; mask < (1 << seats); mask++)
        {
            if (dp[mask] < 0) continue;
            int c = BitOperations.PopCount((uint)mask);
            if (c == n)
            {
                best = Math.Max(best, dp[mask]);
                continue;
            }
            for (int j = 0; j < seats; j++)
            {
                if ((mask & (1 << j)) != 0) continue;
                int nxt = mask | (1 << j);
                int val = dp[mask] + (nums[c] & (j / 2 + 1));
                if (val > dp[nxt]) dp[nxt] = val;
            }
        }
        return best;
    }
}
