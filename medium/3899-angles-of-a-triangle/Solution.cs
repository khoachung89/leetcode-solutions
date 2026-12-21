public class Solution
{
    public double[] InternalAngles(int[] sides)
    {
        var s = (int[])sides.Clone();
        Array.Sort(s);
        double a = s[0], b = s[1], c = s[2];
        if (a + b <= c) return Array.Empty<double>(); // degenerate or impossible
        // the smallest side faces the smallest angle, so the order is already sorted
        return new[] { Angle(a, b, c), Angle(b, a, c), Angle(c, a, b) };
    }

    private static double Angle(double opp, double x, double y)
    {
        double cos = (x * x + y * y - opp * opp) / (2 * x * y);
        return Math.Acos(Math.Clamp(cos, -1.0, 1.0)) * 180.0 / Math.PI;
    }
}
