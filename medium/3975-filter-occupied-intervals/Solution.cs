public class Solution
{
    public IList<IList<int>> FilterOccupiedIntervals(int[][] occupiedIntervals, int freeStart, int freeEnd)
    {
        var sorted = occupiedIntervals.OrderBy(p => p[0]).ThenBy(p => p[1]).ToArray();
        var merged = new List<int[]>();
        foreach (var p in sorted)
        {
            int a = p[0], b = p[1];
            // overlapping or touching (long avoids overflow of last end + 1)
            if (merged.Count > 0 && a <= (long)merged[^1][1] + 1)
                merged[^1][1] = Math.Max(merged[^1][1], b);
            else
                merged.Add(new[] { a, b });
        }
        var result = new List<IList<int>>();
        foreach (var m in merged)
        {
            int a = m[0], b = m[1];
            if (a < freeStart) result.Add(new List<int> { a, Math.Min(b, freeStart - 1) }); // left part
            if (b > freeEnd) result.Add(new List<int> { Math.Max(a, freeEnd + 1), b }); // right part
        }
        return result;
    }
}
