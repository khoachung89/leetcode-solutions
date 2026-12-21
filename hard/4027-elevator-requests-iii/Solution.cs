public class Solution
{
    public long ElevatorRequests(int n, int start, int[][] requests)
    {
        int k = requests.Length, full = (1 << k) - 1;
        // dp[mask, i]: earliest time to have fulfilled the requests in mask, the last one being i
        // (so the elevator stands on floor i). Arriving earlier is never worse: it can wait.
        var dp = new long[full + 1, k];
        for (int mask = 0; mask <= full; mask++)
            for (int i = 0; i < k; i++) dp[mask, i] = long.MaxValue;
        for (int i = 0; i < k; i++)
            dp[1 << i, i] = Math.Max((long)Math.Abs(start - requests[i][1]), requests[i][0]);
        for (int mask = 1; mask <= full; mask++)
        {
            for (int i = 0; i < k; i++)
            {
                long t = dp[mask, i];
                if (t == long.MaxValue) continue;
                for (int j = 0; j < k; j++)
                {
                    if ((mask >> j & 1) == 1) continue;
                    long nt = Math.Max(t + Math.Abs((long)requests[i][1] - requests[j][1]), requests[j][0]);
                    int next = mask | 1 << j;
                    if (nt < dp[next, j]) dp[next, j] = nt;
                }
            }
        }
        long best = long.MaxValue;
        for (int i = 0; i < k; i++) best = Math.Min(best, dp[full, i]);
        return best;
    }
}
