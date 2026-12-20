public class Solution
{
    public long SellingWood(int m, int n, int[][] prices)
    {
        // best[h, w] = most money from an h x w piece (pieces cannot be rotated)
        var best = new long[m + 1, n + 1];
        foreach (var p in prices)
            best[p[0], p[1]] = Math.Max(best[p[0], p[1]], p[2]);
        for (int h = 1; h <= m; h++)
        {
            for (int w = 1; w <= n; w++)
            {
                long v = best[h, w];
                // vertical cuts: widths k and w - k (only up to half, the rest is symmetric)
                for (int k = 1; k * 2 <= w; k++) v = Math.Max(v, best[h, k] + best[h, w - k]);
                // horizontal cuts: heights k and h - k
                for (int k = 1; k * 2 <= h; k++) v = Math.Max(v, best[k, w] + best[h - k, w]);
                best[h, w] = v;
            }
        }
        return best[m, n];
    }
}
