public class Solution
{
    public int MinDistance(int[] houses, int k)
    {
        var h = (int[])houses.Clone();
        Array.Sort(h);
        int n = h.Length;
        // cost[i, j]: one mailbox at the median of h[i..j]; peel the outer pair each time
        var cost = new int[n, n];
        for (int len = 2; len <= n; len++)
            for (int i = 0; i + len - 1 < n; i++)
            {
                int j = i + len - 1;
                cost[i, j] = (i + 1 <= j - 1 ? cost[i + 1, j - 1] : 0) + h[j] - h[i];
            }
        const int INF = int.MaxValue / 2;
        // dp[m, i]: best total for the first i houses using m mailboxes
        var dp = new int[k + 1, n + 1];
        for (int m = 0; m <= k; m++)
            for (int i = 0; i <= n; i++) dp[m, i] = INF;
        dp[0, 0] = 0;
        for (int m = 1; m <= k; m++)
            for (int i = 1; i <= n; i++)
                for (int s = m - 1; s < i; s++) // last group is h[s..i-1]
                    if (dp[m - 1, s] < INF)
                        dp[m, i] = Math.Min(dp[m, i], dp[m - 1, s] + cost[s, i - 1]);
        return dp[k, n];
    }
}
