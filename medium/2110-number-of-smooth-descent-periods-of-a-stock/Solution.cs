public class Solution
{
    public long GetDescentPeriods(int[] prices)
    {
        long total = 0;
        long run = 0; // length of the smooth descent ending at the current day
        for (int i = 0; i < prices.Length; i++)
        {
            run = i > 0 && prices[i - 1] - prices[i] == 1 ? run + 1 : 1;
            total += run; // one new period for each start inside the current run
        }
        return total;
    }
}
