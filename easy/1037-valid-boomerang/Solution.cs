public class Solution
{
    public bool IsBoomerang(int[][] points)
    {
        int x1 = points[0][0], y1 = points[0][1];
        int x2 = points[1][0], y2 = points[1][1];
        int x3 = points[2][0], y3 = points[2][1];
        // Cross product of (p2 - p1) and (p3 - p1) is zero exactly when the points are collinear
        // (which includes any two points being equal).
        return (x2 - x1) * (y3 - y1) != (y2 - y1) * (x3 - x1);
    }
}
