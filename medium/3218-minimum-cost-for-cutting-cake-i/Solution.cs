public class Solution
{
    public int MinimumCost(int m, int n, int[] horizontalCut, int[] verticalCut)
    {
        var h = horizontalCut.OrderByDescending(x => x).ToArray();
        var v = verticalCut.OrderByDescending(x => x).ToArray();
        int i = 0, j = 0, rows = 1, cols = 1, cost = 0;
        while (i < h.Length || j < v.Length)
        {
            if (j == v.Length || (i < h.Length && h[i] >= v[j]))
            {
                cost += h[i++] * cols; // a horizontal line crosses every column strip
                rows++;
            }
            else
            {
                cost += v[j++] * rows;
                cols++;
            }
        }
        return cost;
    }
}
