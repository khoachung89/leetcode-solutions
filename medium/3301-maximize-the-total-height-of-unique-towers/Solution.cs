public class Solution
{
    public long MaximumTotalSum(int[] maximumHeight)
    {
        var sorted = (int[])maximumHeight.Clone();
        Array.Sort(sorted);
        long total = 0;
        long cap = long.MaxValue; // the next tower must stay below the previous height
        for (int i = sorted.Length - 1; i >= 0; i--)
        {
            long cur = Math.Min(sorted[i], cap);
            if (cur <= 0) return -1;
            total += cur;
            cap = cur - 1;
        }
        return total;
    }
}
