using System.Numerics;

public class Solution
{
    public int CountArrangement(int n)
    {
        // dp[mask] = ways to fill positions 1..popcount(mask) using exactly the numbers in mask.
        int full = 1 << n;
        var dp = new int[full];
        dp[0] = 1;
        for (int mask = 0; mask < full; mask++)
        {
            if (dp[mask] == 0) continue;
            int pos = BitOperations.PopCount((uint)mask) + 1; // next position to fill
            for (int k = 1; k <= n; k++)
            {
                int bit = 1 << (k - 1);
                if ((mask & bit) == 0 && (k % pos == 0 || pos % k == 0)) dp[mask | bit] += dp[mask];
            }
        }
        return dp[full - 1];
    }
}
