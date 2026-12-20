public class Solution
{
    public int MinGroups(int[][] intervals)
    {
        int n = intervals.Length;
        var starts = new int[n];
        var ends = new int[n];
        for (int i = 0; i < n; i++)
        {
            starts[i] = intervals[i][0];
            ends[i] = intervals[i][1];
        }
        Array.Sort(starts);
        Array.Sort(ends);
        int groups = 0, j = 0; // ends[j] is the earliest end not yet reused
        foreach (int s in starts)
        {
            if (ends[j] < s) j++; // that group is free again: reuse it
            else groups++;
        }
        return groups;
    }
}
