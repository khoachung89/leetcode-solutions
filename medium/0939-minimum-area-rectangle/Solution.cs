public class Solution
{
    public int MinAreaRect(int[][] points)
    {
        const long KEY = 40001; // coordinates are below this, so x * KEY + y is unique
        var seen = new HashSet<long>(points.Select(p => p[0] * KEY + p[1]));
        long best = 0;
        int n = points.Length;
        for (int i = 0; i < n; i++)
        {
            int x1 = points[i][0], y1 = points[i][1];
            for (int j = i + 1; j < n; j++)
            {
                int x2 = points[j][0], y2 = points[j][1];
                if (x1 == x2 || y1 == y2) continue; // not opposite corners of an axis-aligned rectangle
                long area = (long)Math.Abs(x1 - x2) * Math.Abs(y1 - y2);
                if ((best == 0 || area < best) && seen.Contains(x1 * KEY + y2) && seen.Contains(x2 * KEY + y1))
                    best = area;
            }
        }
        return (int)best;
    }
}
