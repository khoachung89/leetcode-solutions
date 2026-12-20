public class Solution
{
    private IList<int> price = new List<int>();
    private List<IList<int>> offers = new List<IList<int>>();
    private readonly Dictionary<string, int> memo = new Dictionary<string, int>();
    private int n;

    public int ShoppingOffers(IList<int> price, IList<IList<int>> special, IList<int> needs)
    {
        this.price = price;
        n = price.Count;
        memo.Clear();
        // Keep only offers that are cheaper than buying the same items one by one.
        offers = special.Where(o => o[n] < ListCost(o)).ToList();
        return Best(needs.ToArray());
    }

    private int ListCost(IList<int> items)
    {
        int s = 0;
        for (int i = 0; i < n; i++) s += items[i] * price[i];
        return s;
    }

    private int Best(int[] need)
    {
        string key = string.Join(",", need);
        if (memo.TryGetValue(key, out int known)) return known;
        int cost = ListCost(need); // buy everything at list price
        foreach (var o in offers)
        {
            var rest = new int[n];
            bool ok = true;
            for (int i = 0; i < n && ok; i++)
            {
                rest[i] = need[i] - o[i];
                if (rest[i] < 0) ok = false; // the offer must not overshoot any item
            }
            if (ok) cost = Math.Min(cost, o[n] + Best(rest));
        }
        memo[key] = cost;
        return cost;
    }
}
