public class Solution
{
    private readonly double radius, x, y;

    public Solution(double radius, double x_center, double y_center)
    {
        this.radius = radius;
        x = x_center;
        y = y_center;
    }

    public double[] RandPoint()
    {
        // Area inside distance d grows like d^2, so the distance must be r * sqrt(u), not r * u:
        // then P(distance <= d) = (d / r)^2, exactly the share of the disc's area.
        double d = radius * Math.Sqrt(Random.Shared.NextDouble());
        double angle = Random.Shared.NextDouble() * 2 * Math.PI;
        return new[] { x + d * Math.Cos(angle), y + d * Math.Sin(angle) };
    }
}
