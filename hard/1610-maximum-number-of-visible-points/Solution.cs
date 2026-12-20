public class Solution
{
    public int VisiblePoints(IList<IList<int>> points, int angle, IList<int> location)
    {
        int lx = location[0], ly = location[1];
        int same = 0; // points standing on the observer are always visible
        var angles = new List<double>();
        foreach (var p in points)
        {
            if (p[0] == lx && p[1] == ly) same++;
            else angles.Add(Math.Atan2(p[1] - ly, p[0] - lx) * 180.0 / Math.PI);
        }
        angles.Sort();
        // Unroll the circle: a second copy shifted by 360 lets a window wrap past 180 degrees.
        int m = angles.Count;
        for (int i = 0; i < m; i++) angles.Add(angles[i] + 360);
        int best = 0, left = 0;
        const double eps = 1e-9;
        for (int right = 0; right < angles.Count; right++)
        {
            while (angles[right] - angles[left] > angle + eps) left++;
            best = Math.Max(best, right - left + 1);
        }
        // A window never holds more than the real number of points (each copy spans 360 > angle).
        return same + Math.Min(best, m);
    }
}
