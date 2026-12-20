public class Solution
{
    public int[] FindRightInterval(int[][] intervals)
    {
        int n = intervals.Length;
        // starts are unique, so sort indices by start and binary search them
        var order = Enumerable.Range(0, n).ToArray();
        Array.Sort(order, (a, b) => intervals[a][0].CompareTo(intervals[b][0]));
        var result = new int[n];
        for (int i = 0; i < n; i++)
        {
            int end = intervals[i][1];
            int lo = 0, hi = n; // first position whose start >= end
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (intervals[order[mid]][0] < end) lo = mid + 1;
                else hi = mid;
            }
            result[i] = lo < n ? order[lo] : -1;
        }
        return result;
    }
}
