public class Solution
{
    public long CountIntersectingIntervals(int[][] intervals)
    {
        int n = intervals.Length;
        int[] starts = intervals.Select(iv => iv[0]).ToArray();
        Array.Sort(starts);
        // A pair is disjoint exactly when one interval ends before the other starts;
        // count it once, from the interval that ends first.
        long disjoint = 0;
        foreach (var iv in intervals)
        {
            int e = iv[1], lo = 0, hi = n; // first start > e
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (starts[mid] <= e) lo = mid + 1; else hi = mid;
            }
            disjoint += n - lo;
        }
        return (long)n * (n - 1) / 2 - disjoint;
    }
}
