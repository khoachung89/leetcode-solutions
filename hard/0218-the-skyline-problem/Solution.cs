public class Solution
{
    public IList<IList<int>> GetSkyline(int[][] buildings)
    {
        if (buildings.Length == 0) return new List<IList<int>>();
        var points = Build(buildings, 0, buildings.Length - 1);
        var result = new List<IList<int>>(points.Count);
        foreach (var p in points) result.Add(new List<int> { p.X, p.H });
        return result;
    }

    // skyline of buildings[lo..hi]
    private static List<(int X, int H)> Build(int[][] buildings, int lo, int hi)
    {
        if (lo == hi)
        {
            var b = buildings[lo];
            return new List<(int, int)> { (b[0], b[2]), (b[1], 0) };
        }
        int mid = (lo + hi) / 2;
        return Merge(Build(buildings, lo, mid), Build(buildings, mid + 1, hi));
    }

    private static List<(int X, int H)> Merge(List<(int X, int H)> a, List<(int X, int H)> b)
    {
        var output = new List<(int X, int H)>(a.Count + b.Count);
        int i = 0, j = 0, ha = 0, hb = 0; // ha, hb: current height of each skyline
        while (i < a.Count || j < b.Count)
        {
            long xa = i < a.Count ? a[i].X : long.MaxValue;
            long xb = j < b.Count ? b[j].X : long.MaxValue;
            long x = Math.Min(xa, xb);
            if (xa == x) ha = a[i++].H;
            if (xb == x) hb = b[j++].H;
            int h = Math.Max(ha, hb);
            if (output.Count == 0 || output[^1].H != h) output.Add(((int)x, h)); // keep only changes
        }
        return output;
    }
}
