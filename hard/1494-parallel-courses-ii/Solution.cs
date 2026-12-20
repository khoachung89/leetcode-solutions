using System.Numerics;

public class Solution
{
    public int MinNumberOfSemesters(int n, int[][] relations, int k)
    {
        var prereq = new int[n]; // bitmask of courses that must come before course i
        foreach (var r in relations) prereq[r[1] - 1] |= 1 << (r[0] - 1);
        int size = 1 << n;
        int INF = n + 1;
        var dp = new int[size]; // dp[mask] = fewest semesters to finish exactly `mask`
        Array.Fill(dp, INF);
        dp[0] = 0;
        for (int mask = 0; mask < size; mask++)
        {
            if (dp[mask] == INF) continue;
            int avail = 0;
            for (int i = 0; i < n; i++)
            {
                if (((mask >> i) & 1) == 0 && (prereq[i] & mask) == prereq[i]) avail |= 1 << i;
            }
            if (BitOperations.PopCount((uint)avail) <= k)
            {
                int nxt = mask | avail;
                dp[nxt] = Math.Min(dp[nxt], dp[mask] + 1);
                continue;
            }
            for (int sub = avail; sub > 0; sub = (sub - 1) & avail)
            {
                if (BitOperations.PopCount((uint)sub) == k)
                {
                    int nxt = mask | sub;
                    dp[nxt] = Math.Min(dp[nxt], dp[mask] + 1);
                }
            }
        }
        return dp[size - 1];
    }
}
