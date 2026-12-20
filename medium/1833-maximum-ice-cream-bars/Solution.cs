public class Solution
{
    public int MaxIceCream(int[] costs, int coins)
    {
        int top = 0;
        foreach (int c in costs) if (c > top) top = c;
        var count = new int[top + 1];
        foreach (int c in costs) count[c]++;
        int bought = 0;
        for (int price = 1; price <= top; price++) // cheapest first (counting sort)
        {
            if (count[price] == 0) continue;
            if (price > coins) break;
            int take = Math.Min(count[price], coins / price);
            bought += take;
            coins -= take * price;
        }
        return bought;
    }
}
