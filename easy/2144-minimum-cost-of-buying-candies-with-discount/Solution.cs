public class Solution
{
    public int MinimumCost(int[] cost)
    {
        var prices = (int[])cost.Clone();
        Array.Sort(prices);
        Array.Reverse(prices);
        int total = 0;
        // In each group of three (most expensive first) the third one is free.
        for (int i = 0; i < prices.Length; i++)
        {
            if (i % 3 != 2) total += prices[i];
        }
        return total;
    }
}
