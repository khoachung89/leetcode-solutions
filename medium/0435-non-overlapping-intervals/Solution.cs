public class Solution
{
    public int EraseOverlapIntervals(int[][] intervals)
    {
        Array.Sort(intervals, (a, b) => a[1].CompareTo(b[1])); // earliest end first
        int kept = 0;
        long lastEnd = long.MinValue;
        foreach (var iv in intervals)
        {
            if (iv[0] >= lastEnd) // touching at a point is allowed
            {
                kept++;
                lastEnd = iv[1];
            }
        }
        return intervals.Length - kept;
    }
}
