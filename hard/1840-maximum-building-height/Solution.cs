public class Solution
{
    public int MaxBuilding(int n, int[][] restrictions)
    {
        var r = new List<long[]> { new long[] { 1, 0 } };
        foreach (var x in restrictions) r.Add(new long[] { x[0], x[1] });
        r.Sort((a, b) => a[0].CompareTo(b[0]));
        if (r[r.Count - 1][0] != n) r.Add(new long[] { n, n - 1 }); // the last building is limited only by the slope
        // Tighten every limit using its left neighbour, then its right neighbour.
        for (int i = 1; i < r.Count; i++)
            r[i][1] = Math.Min(r[i][1], r[i - 1][1] + r[i][0] - r[i - 1][0]);
        for (int i = r.Count - 2; i >= 0; i--)
            r[i][1] = Math.Min(r[i][1], r[i + 1][1] + r[i + 1][0] - r[i][0]);
        long best = 0;
        for (int i = 1; i < r.Count; i++)
        {
            long d = r[i][0] - r[i - 1][0];
            // Climb from both ends until the two slopes meet (long: the sum can pass int range).
            best = Math.Max(best, (r[i - 1][1] + r[i][1] + d) / 2);
        }
        return (int)best;
    }
}
