public class Solution
{
    public long MinimumCost(int m, int n, int[] horizontalCut, int[] verticalCut)
    {
        var h = (int[])horizontalCut.Clone();
        var v = (int[])verticalCut.Clone();
        Array.Sort(h);
        Array.Sort(v);
        // walk both arrays from their largest element
        int i = h.Length - 1, j = v.Length - 1;
        long rows = 1, cols = 1, cost = 0;
        while (i >= 0 || j >= 0)
        {
            if (j < 0 || (i >= 0 && h[i] >= v[j]))
            {
                cost += h[i--] * cols; // a horizontal line crosses every column strip
                rows++;
            }
            else
            {
                cost += v[j--] * rows;
                cols++;
            }
        }
        return cost;
    }
}
