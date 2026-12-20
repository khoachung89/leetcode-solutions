public class Solution
{
    public bool CheckOverlap(int radius, int xCenter, int yCenter, int x1, int y1, int x2, int y2)
    {
        // The rectangle point closest to the centre: clamp each coordinate into the rectangle.
        long nx = Math.Min(Math.Max(xCenter, x1), x2);
        long ny = Math.Min(Math.Max(yCenter, y1), y2);
        long dx = nx - xCenter, dy = ny - yCenter;
        return dx * dx + dy * dy <= (long)radius * radius;
    }
}
