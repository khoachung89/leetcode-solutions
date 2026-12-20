public class Solution
{
    public int[][] Insert(int[][] intervals, int[] newInterval)
    {
        var result = new List<int[]>();
        int start = newInterval[0], end = newInterval[1];
        int i = 0, n = intervals.Length;
        // 1. Intervals that end before the new one starts stay as they are.
        while (i < n && intervals[i][1] < start) result.Add(intervals[i++]);
        // 2. Intervals that overlap the new one are absorbed into it.
        while (i < n && intervals[i][0] <= end)
        {
            start = Math.Min(start, intervals[i][0]);
            end = Math.Max(end, intervals[i][1]);
            i++;
        }
        result.Add(new[] { start, end });
        // 3. Intervals that start after it are copied unchanged.
        while (i < n) result.Add(intervals[i++]);
        return result.ToArray();
    }
}
