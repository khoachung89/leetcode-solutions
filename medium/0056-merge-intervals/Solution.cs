public class Solution
{
    public int[][] Merge(int[][] intervals)
    {
        Array.Sort(intervals, (a, b) => a[0].CompareTo(b[0]));
        var merged = new List<int[]>();
        foreach (var iv in intervals)
        {
            if (merged.Count > 0 && iv[0] <= merged[^1][1])
            {
                // Overlaps (or touches) the last merged interval: stretch it.
                merged[^1][1] = Math.Max(merged[^1][1], iv[1]);
            }
            else
            {
                merged.Add(new[] { iv[0], iv[1] });
            }
        }
        return merged.ToArray();
    }
}
