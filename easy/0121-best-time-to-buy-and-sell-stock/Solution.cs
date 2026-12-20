public class Solution
{
    public int MaxProfit(int[] prices)
    {
        int lowest = prices[0]; // cheapest buying price seen so far
        int best = 0; // doing nothing earns 0
        foreach (int price in prices)
        {
            lowest = Math.Min(lowest, price);
            best = Math.Max(best, price - lowest); // sell today, bought at the cheapest earlier day
        }
        return best;
    }
}
