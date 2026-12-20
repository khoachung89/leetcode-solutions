public class Solution
{
    public int MaxProfit(int[] prices)
    {
        int profit = 0;
        for (int i = 1; i < prices.Length; i++)
        {
            // Collect every day-to-day rise; any longer trade is a sum of such rises.
            if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];
        }
        return profit;
    }
}
