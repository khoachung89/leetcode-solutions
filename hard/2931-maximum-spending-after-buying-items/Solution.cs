public class Solution
{
    public long MaxSpending(int[][] values)
    {
        // Each shop sells from its cheapest end, and that order is already
        // cheapest first, so all items can be bought in globally ascending order.
        var items = values.SelectMany(row => row).ToArray();
        Array.Sort(items);
        long total = 0;
        for (int i = 0; i < items.Length; i++) total += (long)items[i] * (i + 1);
        return total;
    }
}
