public class Solution
{
    public int MaxProfit(int[] prices)
    {
        // Best cash balance after each of the four actions, in order:
        // first buy, first sell, second buy, second sell.
        int buy1 = -prices[0], buy2 = -prices[0];
        int sell1 = 0, sell2 = 0;
        for (int i = 1; i < prices.Length; i++)
        {
            int p = prices[i];
            buy1 = Math.Max(buy1, -p); // first purchase at the cheapest price so far
            sell1 = Math.Max(sell1, buy1 + p); // close the first trade today
            buy2 = Math.Max(buy2, sell1 - p); // reinvest the first profit
            sell2 = Math.Max(sell2, buy2 + p); // close the second trade today
        }
        return sell2;
    }
}
