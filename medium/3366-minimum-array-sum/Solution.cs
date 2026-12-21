public class Solution
{
    public int MinArraySum(int[] nums, int k, int op1, int op2)
    {
        const int INF = int.MaxValue / 2;
        // dp[a, b] = smallest sum so far using a halvings and b subtractions
        var dp = NewGrid(op1, op2, INF);
        dp[0, 0] = 0;
        foreach (int x in nums)
        {
            int half = (x + 1) / 2;
            int sub = x >= k ? x - k : INF;
            int both = INF;
            if (half >= k) both = half - k;                           // halve, then subtract
            if (x >= k) both = Math.Min(both, (x - k + 1) / 2);       // subtract, then halve
            var nd = NewGrid(op1, op2, INF);
            for (int a = 0; a <= op1; a++)
            {
                for (int b = 0; b <= op2; b++)
                {
                    int v = dp[a, b];
                    if (v >= INF) continue;
                    nd[a, b] = Math.Min(nd[a, b], v + x);
                    if (a < op1) nd[a + 1, b] = Math.Min(nd[a + 1, b], v + half);
                    if (b < op2 && sub < INF) nd[a, b + 1] = Math.Min(nd[a, b + 1], v + sub);
                    if (a < op1 && b < op2 && both < INF) nd[a + 1, b + 1] = Math.Min(nd[a + 1, b + 1], v + both);
                }
            }
            dp = nd;
        }
        int best = INF;
        foreach (int v in dp) best = Math.Min(best, v);
        return best;
    }

    private static int[,] NewGrid(int op1, int op2, int fill)
    {
        var g = new int[op1 + 1, op2 + 1];
        for (int a = 0; a <= op1; a++)
            for (int b = 0; b <= op2; b++)
                g[a, b] = fill;
        return g;
    }
}
