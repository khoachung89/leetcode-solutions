public class Solution
{
    public int MaxPoints(int[][] points)
    {
        int n = points.Length;
        if (n <= 2) return n;
        int best = 0;
        for (int i = 0; i < n; i++)
        {
            int x1 = points[i][0], y1 = points[i][1];
            var slopes = new Dictionary<(int, int), int>(); // reduced direction -> number of later points
            for (int j = i + 1; j < n; j++)
            {
                int dx = points[j][0] - x1;
                int dy = points[j][1] - y1;
                int g = Gcd(dx, dy);
                dx /= g;
                dy /= g;
                // one canonical sign per direction: dx > 0, or dx == 0 and dy > 0
                if (dx < 0 || (dx == 0 && dy < 0)) { dx = -dx; dy = -dy; }
                var key = (dx, dy);
                int count = slopes.GetValueOrDefault(key) + 1;
                slopes[key] = count;
                best = Math.Max(best, count + 1); // + 1 for point i itself
            }
        }
        return best;
    }

    private static int Gcd(int a, int b)
    {
        a = Math.Abs(a);
        b = Math.Abs(b);
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
