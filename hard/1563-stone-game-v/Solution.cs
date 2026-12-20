public class Solution
{
    public int StoneGameV(int[] stoneValue)
    {
        int n = stoneValue.Length;
        var prefix = new long[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stoneValue[i];
        long Total(int i, int j) => prefix[j + 1] - prefix[i];

        // dp[i,j]: best score on stones i..j.
        // bestLeft[i,j]  = max over k in i..j of Total(i, k) + dp[i,k]
        // bestRight[i,j] = max over k in i..j of Total(k, j) + dp[k,j]
        var dp = new long[n, n];
        var bestLeft = new long[n, n];
        var bestRight = new long[n, n];
        for (int i = 0; i < n; i++) bestLeft[i, i] = bestRight[i, i] = stoneValue[i];

        for (int i = n - 1; i >= 0; i--)
        {
            int mid = i - 1; // last split k with 2 * Total(i, k) <= Total(i, j)
            for (int j = i + 1; j < n; j++)
            {
                long whole = Total(i, j);
                while (mid + 1 <= j - 1 && 2 * Total(i, mid + 1) <= whole) mid++;
                long best = 0;
                if (mid >= i)
                {
                    // Splits i..mid: the left part is not bigger, keep it.
                    best = bestLeft[i, mid];
                    if (2 * Total(i, mid) == whole) best = Math.Max(best, bestRight[mid + 1, j]);
                }
                // Splits after mid: the right part is smaller, keep it.
                if (mid + 2 <= j) best = Math.Max(best, bestRight[mid + 2, j]);
                dp[i, j] = best;
                bestLeft[i, j] = Math.Max(bestLeft[i, j - 1], whole + best);
                bestRight[i, j] = Math.Max(bestRight[i + 1, j], whole + best);
            }
        }
        return (int)dp[0, n - 1];
    }
}
