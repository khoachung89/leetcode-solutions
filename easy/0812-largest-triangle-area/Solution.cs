public class Solution
{
    public double LargestTriangleArea(int[][] points)
    {
        int n = points.Length;
        long best = 0;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                for (int k = j + 1; k < n; k++)
                {
                    long x1 = points[i][0], y1 = points[i][1];
                    long x2 = points[j][0], y2 = points[j][1];
                    long x3 = points[k][0], y3 = points[k][1];
                    // twice the area, from the cross product (shoelace formula)
                    long twice = Math.Abs((x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1));
                    best = Math.Max(best, twice);
                }
        return best / 2.0;
    }
}
