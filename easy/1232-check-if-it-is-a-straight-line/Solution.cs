public class Solution
{
    public bool CheckStraightLine(int[][] coordinates)
    {
        int x0 = coordinates[0][0], y0 = coordinates[0][1];
        int dx = coordinates[1][0] - x0, dy = coordinates[1][1] - y0;
        for (int i = 2; i < coordinates.Length; i++)
        {
            int x = coordinates[i][0], y = coordinates[i][1];
            // cross product of (dx, dy) and (x - x0, y - y0) must be zero
            if (dx * (y - y0) != dy * (x - x0)) return false;
        }
        return true;
    }
}
