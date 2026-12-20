public class Solution
{
    public int GetNumberOfBacklogOrders(int[][] orders)
    {
        const long MOD = 1_000_000_007;
        // Each backlog entry is {price, remaining amount}; the amount is changed in place
        // on the top entry, which is safe because its priority (the price) never changes.
        var buys = new PriorityQueue<int[], int>();  // priority -price: highest price first
        var sells = new PriorityQueue<int[], int>(); // priority price: lowest price first
        foreach (var o in orders)
        {
            int price = o[0], amount = o[1], kind = o[2];
            if (kind == 0)
            {
                // A buy eats the cheapest sells priced at most `price`.
                while (amount > 0 && sells.Count > 0 && sells.Peek()[0] <= price)
                {
                    var top = sells.Peek();
                    int take = Math.Min(amount, top[1]);
                    amount -= take;
                    top[1] -= take;
                    if (top[1] == 0) sells.Dequeue();
                }
                if (amount > 0) buys.Enqueue(new[] { price, amount }, -price);
            }
            else
            {
                // A sell eats the most generous buys priced at least `price`.
                while (amount > 0 && buys.Count > 0 && buys.Peek()[0] >= price)
                {
                    var top = buys.Peek();
                    int take = Math.Min(amount, top[1]);
                    amount -= take;
                    top[1] -= take;
                    if (top[1] == 0) buys.Dequeue();
                }
                if (amount > 0) sells.Enqueue(new[] { price, amount }, price);
            }
        }
        long total = 0;
        foreach (var (e, _) in buys.UnorderedItems) total += e[1];
        foreach (var (e, _) in sells.UnorderedItems) total += e[1];
        return (int)(total % MOD);
    }
}
