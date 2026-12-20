public class Solution
{
    public int[] BestCoordinate(int[][] towers, int radius)
    {
        int maxX = 0, maxY = 0;
        foreach (var t in towers)
        {
            maxX = Math.Max(maxX, t[0]);
            maxY = Math.Max(maxY, t[1]);
        }
        int r2 = radius * radius;
        int[] best = { 0, 0 };
        int bestQ = 0;
        // x then y increasing: the first strict improvement is the smallest point
        for (int x = 0; x <= maxX; x++)
        {
            for (int y = 0; y <= maxY; y++)
            {
                int q = 0;
                foreach (var t in towers)
                {
                    int dx = t[0] - x, dy = t[1] - y;
                    int d2 = dx * dx + dy * dy;
                    if (d2 <= r2) q += (int)Math.Floor(t[2] / (1 + Math.Sqrt(d2)));
                }
                if (q > bestQ)
                {
                    bestQ = q;
                    best = new[] { x, y };
                }
            }
        }
        return best;
    }
}
