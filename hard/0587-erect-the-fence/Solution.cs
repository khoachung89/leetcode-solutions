public class Solution
{
    public int[][] OuterTrees(int[][] trees)
    {
        var pts = trees.OrderBy(p => p[0]).ThenBy(p => p[1]).ToArray();
        // Andrew's monotone chain: lower hull left to right, upper hull right to left.
        // When every point is collinear both chains hold all of them, so merge without duplicates.
        var seen = new HashSet<(int, int)>();
        var result = new List<int[]>();
        foreach (var p in Chain(pts).Concat(Chain(Enumerable.Reverse(pts))))
            if (seen.Add((p[0], p[1]))) result.Add(p);
        return result.ToArray();
    }

    // > 0: o -> a -> b turns left, < 0: right, 0: the three points are collinear.
    private static int Cross(int[] o, int[] a, int[] b) =>
        (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);

    private static List<int[]> Chain(IEnumerable<int[]> order)
    {
        var hull = new List<int[]>();
        foreach (var p in order)
        {
            // Pop only on a strict right turn, so points lying on an edge stay on the fence.
            while (hull.Count >= 2 && Cross(hull[^2], hull[^1], p) < 0) hull.RemoveAt(hull.Count - 1);
            hull.Add(p);
        }
        return hull;
    }
}
