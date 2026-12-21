public class Solution
{
    public long MaxProfit(int[] prices, int[] strategy, int k)
    {
        int n = prices.Length;
        // pp: prefix sums of prices, ps: prefix sums of strategy[i] * prices[i]
        var pp = new long[n + 1];
        var ps = new long[n + 1];
        for (int i = 0; i < n; i++)
        {
            pp[i + 1] = pp[i] + prices[i];
            ps[i + 1] = ps[i] + (long)strategy[i] * prices[i];
        }
        int half = k / 2;
        long best = 0; // gain of the best window; 0 means "do not modify"
        for (int l = 0; l + k <= n; l++)
        {
            int r = l + k;
            long gain = pp[r] - pp[l + half] - (ps[r] - ps[l]);
            if (gain > best) best = gain;
        }
        return ps[n] + best;
    }
}
