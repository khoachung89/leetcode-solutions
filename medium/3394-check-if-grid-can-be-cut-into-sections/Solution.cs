public class Solution
{
    public bool CheckValidCuts(int n, int[][] rectangles)
    {
        return TwoGaps(rectangles.Select(r => (r[0], r[2])).ToArray())
            || TwoGaps(rectangles.Select(r => (r[1], r[3])).ToArray());
    }

    // true when at least two cut lines fit between the sorted intervals
    private static bool TwoGaps((int start, int finish)[] intervals)
    {
        Array.Sort(intervals);
        int gaps = 0, reach = intervals[0].finish;
        for (int i = 1; i < intervals.Length; i++)
        {
            if (intervals[i].start >= reach && ++gaps == 2) return true;
            reach = Math.Max(reach, intervals[i].finish);
        }
        return false;
    }
}
