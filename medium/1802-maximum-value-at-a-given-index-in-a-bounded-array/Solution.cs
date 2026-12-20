public class Solution
{
    // sum of cnt cells next to a peak v, each one less than the last, never below 1
    private static long Side(long v, long cnt)
    {
        if (v - 1 >= cnt) return (v - 1 + v - cnt) * cnt / 2;
        return (v - 1) * v / 2 + (cnt - (v - 1));
    }

    public int MaxValue(int n, int index, int maxSum)
    {
        long lo = 1, hi = maxSum;
        while (lo < hi)
        {
            long mid = (lo + hi + 1) / 2;
            if (mid + Side(mid, index) + Side(mid, n - index - 1) <= maxSum) lo = mid;
            else hi = mid - 1;
        }
        return (int)lo;
    }
}
