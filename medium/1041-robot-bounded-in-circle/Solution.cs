public class Solution
{
    public bool IsRobotBounded(string instructions)
    {
        int x = 0, y = 0;
        int dx = 0, dy = 1; // facing north
        foreach (char c in instructions)
        {
            if (c == 'G')
            {
                x += dx;
                y += dy;
            }
            else if (c == 'L')
            {
                (dx, dy) = (-dy, dx);
            }
            else
            {
                (dx, dy) = (dy, -dx);
            }
        }
        // Bounded iff back at the origin, or no longer facing north after one pass.
        return (x == 0 && y == 0) || !(dx == 0 && dy == 1);
    }
}
