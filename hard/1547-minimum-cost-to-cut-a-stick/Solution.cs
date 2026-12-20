public class Solution
{
    public int MinCost(int n, int[] cuts)
    {
        var sorted = (int[])cuts.Clone();
        Array.Sort(sorted);
        int m = sorted.Length + 2;
        var pts = new int[m];
        pts[m - 1] = n;
        for (int i = 0; i < sorted.Length; i++) pts[i + 1] = sorted[i];
        // dp[i, j] = cheapest way to make every cut strictly between pts[i] and pts[j]
        var dp = new int[m, m];
        for (int gap = 2; gap < m; gap++)
        {
            for (int i = 0; i + gap < m; i++)
            {
                int j = i + gap;
                int best = int.MaxValue;
                for (int k = i + 1; k < j; k++) best = Math.Min(best, dp[i, k] + dp[k, j]);
                dp[i, j] = best + pts[j] - pts[i];
            }
        }
        return dp[0, m - 1];
    }
}
