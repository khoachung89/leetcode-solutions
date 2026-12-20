public class MyCalendarTwo
{
    private readonly List<(int Start, int End)> booked = new(); // every accepted booking [start, end)
    private readonly List<(int Start, int End)> overlaps = new(); // stretches that are already booked twice

    public bool Book(int startTime, int endTime)
    {
        // A third booking is created exactly when the new one meets a double-booked stretch.
        foreach (var (s, e) in overlaps)
            if (s < endTime && startTime < e) return false;
        // Accept: every overlap with an earlier booking becomes a new double-booked stretch.
        foreach (var (s, e) in booked)
        {
            int lo = Math.Max(s, startTime), hi = Math.Min(e, endTime);
            if (lo < hi) overlaps.Add((lo, hi));
        }
        booked.Add((startTime, endTime));
        return true;
    }
}
