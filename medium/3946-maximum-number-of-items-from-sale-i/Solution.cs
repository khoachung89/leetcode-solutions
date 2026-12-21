public class Solution
{
    public int MaximumSaleItems(int[][] items, int budget)
    {
        int maxF = items.Max(x => x[0]);
        int cheapest = items.Min(x => x[1]);
        var cnt = new int[maxF + 1];
        foreach (var it in items) cnt[it[0]]++;
        // 0/1 knapsack on "first copy" of each item: it is worth itself plus one free
        // copy of every other item whose factor is a multiple of this factor
        var dp = new int[budget + 1]; // dp[c]: best value of first copies costing at most c
        foreach (var it in items)
        {
            int f = it[0], p = it[1], gain = 0; // 1 + bonus (cnt includes the item itself)
            for (int x = f; x <= maxF; x += f) gain += cnt[x];
            for (int c = budget; c >= p; c--) dp[c] = Math.Max(dp[c], dp[c - p] + gain);
        }
        // every other copy is worth exactly 1, so spend the rest on the cheapest item
        int best = 0;
        for (int c = 0; c <= budget; c++) best = Math.Max(best, dp[c] + (budget - c) / cheapest);
        return best;
    }
}
