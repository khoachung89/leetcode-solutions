public class Solution
{
    public int MaxSumDistinctTriplet(int[] x, int[] y)
    {
        var best = new Dictionary<int, int>(); // x value -> largest y seen with it
        for (int i = 0; i < x.Length; i++)
            if (y[i] > best.GetValueOrDefault(x[i], -1)) best[x[i]] = y[i];
        if (best.Count < 3) return -1;
        var top = best.Values.OrderByDescending(v => v).ToArray();
        return top[0] + top[1] + top[2];
    }
}
