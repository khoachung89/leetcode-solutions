public class Solution
{
    public int RobotSim(int[] commands, int[][] obstacles)
    {
        var blocked = new HashSet<(int, int)>();
        foreach (var o in obstacles) blocked.Add((o[0], o[1]));
        int[] dx = { 0, 1, 0, -1 }; // north, east, south, west
        int[] dy = { 1, 0, -1, 0 };
        int x = 0, y = 0, d = 0, best = 0;
        foreach (int c in commands)
        {
            if (c == -2) d = (d + 3) % 4; // turn left
            else if (c == -1) d = (d + 1) % 4; // turn right
            else
            {
                for (int s = 0; s < c; s++)
                {
                    int nx = x + dx[d], ny = y + dy[d];
                    if (blocked.Contains((nx, ny))) break; // stop in front of the obstacle
                    x = nx;
                    y = ny;
                }
                best = Math.Max(best, x * x + y * y);
            }
        }
        return best;
    }
}
