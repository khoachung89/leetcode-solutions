public class Solution
{
    public long MaximumProfit(int[] prices, int k)
    {
        const long NEG = long.MinValue / 4;
        // free[j]: j transactions finished, holding nothing
        // lng[j]: j finished, a normal transaction open (bought)
        // shrt[j]: j finished, a short transaction open (sold first)
        var free = new long[k + 1];
        var lng = new long[k + 1];
        var shrt = new long[k + 1];
        Array.Fill(free, NEG);
        Array.Fill(lng, NEG);
        Array.Fill(shrt, NEG);
        free[0] = 0;
        foreach (int p in prices)
        {
            // every new value reads only yesterday's values, so a transaction
            // cannot end and another start on the same day
            var nfree = (long[])free.Clone();
            for (int j = 1; j <= k; j++)
                nfree[j] = Math.Max(free[j], Math.Max(lng[j - 1] + p, shrt[j - 1] - p));
            for (int j = 0; j < k; j++)
            {
                lng[j] = Math.Max(lng[j], free[j] - p);
                shrt[j] = Math.Max(shrt[j], free[j] + p);
            }
            free = nfree;
        }
        return free.Max();
    }
}
