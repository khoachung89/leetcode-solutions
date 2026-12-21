public class Solution
{
    public int MinimumDistance(int[][] points)
    {
        int n = points.Length;
        var s = new int[n]; // Manhattan distance = max(|ds|, |dd|)
        var d = new int[n];
        for (int i = 0; i < n; i++)
        {
            s[i] = points[i][0] + points[i][1];
            d[i] = points[i][0] - points[i][1];
        }

        // largest pairwise Manhattan distance with point `skip` removed
        int Spread(int skip)
        {
            int hiS = int.MinValue, loS = int.MaxValue, hiD = int.MinValue, loD = int.MaxValue;
            for (int i = 0; i < n; i++)
            {
                if (i == skip) continue;
                hiS = Math.Max(hiS, s[i]); loS = Math.Min(loS, s[i]);
                hiD = Math.Max(hiD, d[i]); loD = Math.Min(loD, d[i]);
            }
            return Math.Max(hiS - loS, hiD - loD);
        }

        // only removing a point that holds one of the four extremes can help
        int maxS = 0, minS = 0, maxD = 0, minD = 0;
        for (int i = 1; i < n; i++)
        {
            if (s[i] > s[maxS]) maxS = i;
            if (s[i] < s[minS]) minS = i;
            if (d[i] > d[maxD]) maxD = i;
            if (d[i] < d[minD]) minD = i;
        }
        int best = int.MaxValue;
        foreach (int c in new HashSet<int> { maxS, minS, maxD, minD }) best = Math.Min(best, Spread(c));
        return best;
    }
}
