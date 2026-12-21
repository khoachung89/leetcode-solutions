using System.Numerics;

public class Solution
{
    public int MaxProfit(int n, int[][] edges, int[] score)
    {
        var need = new int[n]; // need[v]: bitmask of nodes that must come before v
        foreach (var e in edges) need[e[1]] |= 1 << e[0];
        int full = (1 << n) - 1;
        // dp[mask]: best profit when the nodes in mask fill positions 1..popcount(mask)
        var dp = new int[1 << n];
        Array.Fill(dp, -1);
        dp[0] = 0;
        for (int mask = 0; mask < full; mask++)
        {
            int cur = dp[mask];
            if (cur < 0) continue;
            int position = BitOperations.PopCount((uint)mask) + 1;
            for (int v = 0; v < n; v++)
            {
                int bit = 1 << v;
                if ((mask & bit) == 0 && (need[v] & mask) == need[v])
                {
                    int cand = cur + score[v] * position;
                    if (cand > dp[mask | bit]) dp[mask | bit] = cand;
                }
            }
        }
        return dp[full];
    }
}
