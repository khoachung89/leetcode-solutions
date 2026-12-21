public class Solution
{
    public int FindMinimumTime(IList<int> strength, int k)
    {
        int n = strength.Count;
        int full = 1 << n;
        var dp = new int[full];
        Array.Fill(dp, int.MaxValue);
        dp[0] = 0;
        for (int mask = 0; mask < full; mask++)
        {
            if (dp[mask] == int.MaxValue) continue;
            int factor = 1 + k * System.Numerics.BitOperations.PopCount((uint)mask);
            for (int i = 0; i < n; i++)
            {
                if ((mask >> i & 1) == 1) continue;
                int t = (strength[i] + factor - 1) / factor;
                int nxt = mask | 1 << i;
                if (dp[mask] + t < dp[nxt]) dp[nxt] = dp[mask] + t;
            }
        }
        return dp[full - 1];
    }
}
