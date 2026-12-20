public class Solution
{
    public int MaxProfit(int k, int[] prices)
    {
        int n = prices.Length;
        if (n < 2 || k == 0) return 0;
        // With at least n/2 trades allowed, the limit never binds:
        // take every price rise.
        if (2 * k >= n)
        {
            int total = 0;
            for (int i = 1; i < n; i++) total += Math.Max(0, prices[i] - prices[i - 1]);
            return total;
        }
        // buy[j] / sell[j]: best cash after the j-th buy / j-th sell (j = 1..k).
        var buy = new int[k + 1];
        var sell = new int[k + 1];
        Array.Fill(buy, -prices[0]);
        for (int i = 1; i < n; i++)
        {
            int p = prices[i];
            for (int j = 1; j <= k; j++)
            {
                buy[j] = Math.Max(buy[j], sell[j - 1] - p);
                sell[j] = Math.Max(sell[j], buy[j] + p);
            }
        }
        return sell[k];
    }
}
