public class Solution
{
    public int BuyChoco(int[] prices, int money)
    {
        // Track the two cheapest prices in one pass.
        int first = int.MaxValue, second = int.MaxValue;
        foreach (int p in prices)
        {
            if (p < first)
            {
                second = first;
                first = p;
            }
            else if (p < second)
            {
                second = p;
            }
        }
        long cost = (long)first + second;
        return cost <= money ? (int)(money - cost) : money;
    }
}
