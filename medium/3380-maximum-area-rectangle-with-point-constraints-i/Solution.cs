public class Solution
{
    public int MaxRectangleArea(int[][] points)
    {
        var pts = new HashSet<(int, int)>(points.Select(p => (p[0], p[1])));
        int best = -1;
        foreach (var a in points)
        {
            foreach (var b in points)
            {
                int x1 = a[0], y1 = a[1], x2 = b[0], y2 = b[1];
                if (x1 >= x2 || y1 >= y2) continue;
                if (!pts.Contains((x1, y2)) || !pts.Contains((x2, y1))) continue;
                int inside = 0;
                foreach (var p in points)
                    if (x1 <= p[0] && p[0] <= x2 && y1 <= p[1] && p[1] <= y2) inside++;
                if (inside == 4) best = Math.Max(best, (x2 - x1) * (y2 - y1));
            }
        }
        return best;
    }
}
