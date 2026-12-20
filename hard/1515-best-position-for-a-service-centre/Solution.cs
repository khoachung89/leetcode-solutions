public class Solution
{
    private const int Iter = 100; // each round keeps 2/3 of the range
    private int[][] _pos = Array.Empty<int[]>();

    public double GetMinDistSum(int[][] positions)
    {
        _pos = positions;
        // The minimum over y of a convex function is still convex in x.
        double lo = 0, hi = 100;
        for (int it = 0; it < Iter; it++)
        {
            double m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
            if (BestY(m1) < BestY(m2)) hi = m2;
            else lo = m1;
        }
        return BestY((lo + hi) / 2);
    }

    // For a fixed x the total distance is convex in y: ternary search it.
    private double BestY(double x)
    {
        double lo = 0, hi = 100;
        for (int it = 0; it < Iter; it++)
        {
            double m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
            if (Total(x, m1) < Total(x, m2)) hi = m2;
            else lo = m1;
        }
        return Total(x, (lo + hi) / 2);
    }

    private double Total(double x, double y)
    {
        double s = 0;
        foreach (var p in _pos)
        {
            double dx = x - p[0], dy = y - p[1];
            s += Math.Sqrt(dx * dx + dy * dy);
        }
        return s;
    }
}
