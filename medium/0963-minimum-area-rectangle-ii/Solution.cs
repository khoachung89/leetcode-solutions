public class Solution
{
    public double MinAreaFreeRect(int[][] points)
    {
        // Two segments are the diagonals of a rectangle exactly when they share
        // their midpoint and have the same length. Group point pairs by that.
        var groups = new Dictionary<(int, int, long), List<(int, int)>>();
        int n = points.Length;
        for (int i = 0; i < n; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                long dx = points[i][0] - points[j][0], dy = points[i][1] - points[j][1];
                var key = (points[i][0] + points[j][0], points[i][1] + points[j][1], dx * dx + dy * dy);
                if (!groups.TryGetValue(key, out var list)) groups[key] = list = new List<(int, int)>();
                list.Add((i, j));
            }
        }

        double best = double.PositiveInfinity;
        foreach (var pairs in groups.Values)
        {
            for (int a = 0; a < pairs.Count; a++)
            {
                int p = pairs[a].Item1;
                for (int b = a + 1; b < pairs.Count; b++)
                {
                    var (r, s) = pairs[b];
                    // Rectangle p, r, q, s: sides p-r and p-s.
                    double side1 = Dist(points[p], points[r]);
                    double side2 = Dist(points[p], points[s]);
                    best = Math.Min(best, side1 * side2);
                }
            }
        }
        return double.IsPositiveInfinity(best) ? 0.0 : best;
    }

    private static double Dist(int[] u, int[] v)
    {
        double dx = u[0] - v[0], dy = u[1] - v[1];
        return Math.Sqrt(dx * dx + dy * dy);
    }
}
