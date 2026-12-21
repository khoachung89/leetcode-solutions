public class Solution
{
    public long MinCost(int n, int[][] cost)
    {
        const long INF = long.MaxValue / 4;
        // dp[a, b]: cheapest cost so far with left house colour a and its mirror colour b.
        var dp = new long[3, 3];
        for (int i = 0; i < n / 2; i++)
        {
            int j = n - 1 - i;
            var ndp = new long[3, 3];
            for (int a = 0; a < 3; a++)
            {
                for (int b = 0; b < 3; b++)
                {
                    ndp[a, b] = INF;
                    if (a == b) continue; // mirrored houses differ
                    long best = i == 0 ? 0 : INF;
                    if (i > 0)
                    {
                        for (int pa = 0; pa < 3; pa++)
                        {
                            if (pa == a) continue; // neighbours on the left side differ
                            for (int pb = 0; pb < 3; pb++)
                            {
                                if (pb != b && dp[pa, pb] < best) best = dp[pa, pb];
                            }
                        }
                    }
                    ndp[a, b] = best + cost[i][a] + cost[j][b];
                }
            }
            dp = ndp;
        }
        long ans = INF;
        foreach (long v in dp) ans = Math.Min(ans, v);
        return ans;
    }
}
