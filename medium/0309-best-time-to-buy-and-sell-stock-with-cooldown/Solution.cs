public class Solution
{
    public int MaxProfit(int[] prices)
    {
        // Best profit at the end of the current day, by the state we end the day in:
        int hold = -prices[0]; // holding a share
        int sold = 0; // just sold today (tomorrow is a cooldown)
        int rest = 0; // no share and free to buy tomorrow
        foreach (int p in prices)
        {
            int prevSold = sold;
            sold = hold + p;
            hold = Math.Max(hold, rest - p); // buy only from a free (rest) state
            rest = Math.Max(rest, prevSold);
        }
        return Math.Max(sold, rest);
    }
}
