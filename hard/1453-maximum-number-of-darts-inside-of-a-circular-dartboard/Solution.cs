public class Solution
{
    public int NumPoints(int[][] darts, int r)
    {
        int n = darts.Length;
        const double eps = 1e-7;
        int best = 1; // a circle around any single dart holds it

        int Count(double cx, double cy)
        {
            int c = 0;
            foreach (var p in darts)
            {
                double ex = p[0] - cx, ey = p[1] - cy;
                if (Math.Sqrt(ex * ex + ey * ey) <= r + eps) c++;
            }
            return c;
        }

        for (int i = 0; i < n; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                double dx = darts[j][0] - darts[i][0], dy = darts[j][1] - darts[i][1];
                double d = Math.Sqrt(dx * dx + dy * dy);
                if (d == 0 || d > 2.0 * r) continue;
                // The two circles of radius r whose border passes through both darts.
                double mx = (darts[i][0] + darts[j][0]) / 2.0, my = (darts[i][1] + darts[j][1]) / 2.0;
                double h = Math.Sqrt(Math.Max(0.0, (double)r * r - (d / 2) * (d / 2)));
                double ox = -dy / d * h, oy = dx / d * h;
                best = Math.Max(best, Math.Max(Count(mx + ox, my + oy), Count(mx - ox, my - oy)));
            }
        }
        return best;
    }
}
