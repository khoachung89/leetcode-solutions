public class Solution
{
    public int MaxProfit(int[] inventory, int orders)
    {
        const long MOD = 1_000_000_007L;
        long SoldAbove(long t)
        {
            long s = 0;
            foreach (int x in inventory) if (x > t) s += x - t;
            return s;
        }
        long lo = 0, hi = inventory.Max();
        while (lo < hi)
        {
            long mid = (lo + hi) / 2;
            if (SoldAbove(mid) <= orders) hi = mid;
            else lo = mid + 1;
        }
        long th = lo;
        long profit = 0, sold = 0;
        foreach (int x in inventory)
        {
            if (x > th)
            {
                // values th+1 .. x; the product is at most about 2e18, inside long
                long sum = (x + th + 1) * (x - th) / 2;
                profit = (profit + sum % MOD) % MOD;
                sold += x - th;
            }
        }
        profit = (profit + (orders - sold) % MOD * (th % MOD)) % MOD; // remaining balls are each worth th
        return (int)profit;
    }
}
