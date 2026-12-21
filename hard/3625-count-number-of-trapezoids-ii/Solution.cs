public class Solution
{
    public int CountTrapezoids(int[][] points)
    {
        static int Gcd(int a, int b)
        {
            a = Math.Abs(a); b = Math.Abs(b);
            while (b != 0) { int t = a % b; a = b; b = t; }
            return a;
        }
        var bySlope = new Dictionary<long, int>();
        var byLine = new Dictionary<long, int>();
        var byMid = new Dictionary<long, int>();
        var byMidSlope = new Dictionary<long, int>();
        int Bump(Dictionary<long, int> m, long key)
        {
            int v = m.GetValueOrDefault(key);
            m[key] = v + 1;
            return v;
        }
        long pairsParallel = 0; // pairs of parallel segments on different lines
        long pairsSameMid = 0;  // pairs of segments sharing a midpoint, not collinear
        int n = points.Length;
        for (int i = 0; i < n; i++)
        {
            int x1 = points[i][0], y1 = points[i][1];
            for (int j = i + 1; j < n; j++)
            {
                int x2 = points[j][0], y2 = points[j][1];
                int dx = x2 - x1, dy = y2 - y1;
                int g = Gcd(dx, dy);
                dx /= g; dy /= g;
                if (dx < 0 || (dx == 0 && dy < 0)) { dx = -dx; dy = -dy; }
                long slope = (long)dx * 4001 + (dy + 2000);
                long line = slope * 8000001 + ((long)dy * x1 - (long)dx * y1 + 4000000);
                long mid = (long)(x1 + x2 + 2000) * 4001 + (y1 + y2 + 2000);
                long midSlope = mid * 8007001 + slope;
                // the new segment pairs with every earlier one
                pairsParallel += Bump(bySlope, slope) - Bump(byLine, line);
                pairsSameMid += Bump(byMid, mid) - Bump(byMidSlope, midSlope);
            }
        }
        // every parallelogram was counted twice among parallel pairs
        return (int)(pairsParallel - pairsSameMid);
    }
}
