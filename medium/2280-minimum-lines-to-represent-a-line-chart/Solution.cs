public class Solution
{
    public int MinimumLines(int[][] stockPrices)
    {
        var pts = stockPrices.OrderBy(p => p[0]).ToArray(); // by day
        if (pts.Length < 2) return 0;
        int lines = 1;
        for (int i = 2; i < pts.Length; i++)
        {
            long x0 = pts[i - 2][0], y0 = pts[i - 2][1];
            long x1 = pts[i - 1][0], y1 = pts[i - 1][1];
            long x2 = pts[i][0], y2 = pts[i][1];
            // slopes differ <=> cross products differ; they reach 1e18, which fits in long
            if ((y1 - y0) * (x2 - x1) != (y2 - y1) * (x1 - x0)) lines++;
        }
        return lines;
    }
}
