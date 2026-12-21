public class Solution
{
    public int CountIntersectingIntervals(int[][] intervals)
    {
        int n = intervals.Length, count = 0;
        for (int i = 0; i < n; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                // closed intervals share a point iff the later start is not after the earlier end
                if (Math.Max(intervals[i][0], intervals[j][0]) <= Math.Min(intervals[i][1], intervals[j][1])) count++;
            }
        }
        return count;
    }
}
