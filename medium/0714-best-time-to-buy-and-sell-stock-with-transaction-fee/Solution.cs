public class Solution
{
    public int MaxProfit(int[] prices, int fee)
    {
        int cash = 0; // best profit so far while holding no share
        int hold = -prices[0]; // best profit so far while holding one share
        for (int i = 1; i < prices.Length; i++)
        {
            cash = Math.Max(cash, hold + prices[i] - fee); // rest, or sell today and pay the fee
            hold = Math.Max(hold, cash - prices[i]); // rest, or buy today
        }
        return cash;
    }
}
