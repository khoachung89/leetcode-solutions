public class Solution
{
    public int RemoveCoveredIntervals(int[][] intervals)
    {
        // Start ascending; for equal starts the longest first, so it covers the shorter ones.
        var sorted = intervals.OrderBy(iv => iv[0]).ThenByDescending(iv => iv[1]);
        int kept = 0, maxEnd = -1; // furthest end among the intervals seen so far
        foreach (var iv in sorted)
        {
            if (iv[1] > maxEnd) // not covered by any earlier interval
            {
                kept++;
                maxEnd = iv[1];
            }
        }
        return kept;
    }
}
